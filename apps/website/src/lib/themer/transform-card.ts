import {
	CARD_PADDING_PRESETS,
	CARD_RADIUS_PRESETS,
	type CardConfig,
} from "@/registry/component-presets/card-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { setRadiusClass } from "./transform-variants"

function getClassLiteral(
	source: ReturnType<Project["createSourceFile"]>,
	fnName: string
) {
	return source
		.getFunction(fnName)
		?.getDescendantsOfKind(SyntaxKind.CallExpression)
		.find((call) => call.getExpression().getText() === "cn")
		?.getArguments()[0]
		?.asKind(SyntaxKind.StringLiteral)
}

export function transformCardCode(
	sourceCode: string,
	config?: Partial<CardConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"card.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { radius, padding } = config

	const cardLit = getClassLiteral(source, "Card")
	if (cardLit) {
		let value = cardLit.getLiteralValue()
		if (radius) {
			value = setRadiusClass(value, CARD_RADIUS_PRESETS[radius])
		}
		if (padding) {
			const px = CARD_PADDING_PRESETS[padding]
			value = value
				.replace(/(?:^|\s)py-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` py-[${px}px]`)
				.trim()
		}
		cardLit.setLiteralValue(value)
	}

	if (padding) {
		const px = CARD_PADDING_PRESETS[padding]

		const headerLit = getClassLiteral(source, "CardHeader")
		if (headerLit) {
			headerLit.setLiteralValue(
				headerLit
					.getLiteralValue()
					.replace(/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` px-[${px}px]`)
					.replace(
						/\[\.border-b\]:pb-(?:\[[^\]]+\]|[\d.]+)/,
						`[.border-b]:pb-[${px}px]`
					)
					.trim()
			)
		}

		const contentLit = getClassLiteral(source, "CardContent")
		if (contentLit) {
			contentLit.setLiteralValue(
				contentLit
					.getLiteralValue()
					.replace(/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` px-[${px}px]`)
					.trim()
			)
		}

		const footerLit = getClassLiteral(source, "CardFooter")
		if (footerLit) {
			footerLit.setLiteralValue(
				footerLit
					.getLiteralValue()
					.replace(/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` px-[${px}px]`)
					.replace(
						/\[\.border-t\]:pt-(?:\[[^\]]+\]|[\d.]+)/,
						`[.border-t]:pt-[${px}px]`
					)
					.trim()
			)
		}
	}

	return source.getText()
}
