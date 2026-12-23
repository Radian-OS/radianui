import {
	HOVER_CARD_PADDING_PRESETS,
	HOVER_CARD_RADIUS_PRESETS,
	type HoverCardConfig,
} from "@/registry/component-presets/hover-card-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { setRadiusClass } from "./transform-variants"

export function transformHoverCardCode(
	sourceCode: string,
	config?: Partial<HoverCardConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"hover-card.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { radius, padding } = config

	const contentLit = source
		.getFunction("HoverCardContent")
		?.getDescendantsOfKind(SyntaxKind.CallExpression)
		.find((call) => call.getExpression().getText() === "cn")
		?.getArguments()[0]
		?.asKind(SyntaxKind.StringLiteral)

	if (contentLit) {
		let value = contentLit.getLiteralValue()
		if (radius) {
			value = setRadiusClass(value, HOVER_CARD_RADIUS_PRESETS[radius])
		}
		if (padding) {
			const px = HOVER_CARD_PADDING_PRESETS[padding]
			value = value
				.replace(/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` p-[${px}px]`)
				.trim()
		}
		contentLit.setLiteralValue(value)
	}

	return source.getText()
}
