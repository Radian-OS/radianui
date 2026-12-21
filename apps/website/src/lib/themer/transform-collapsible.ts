import {
	COLLAPSIBLE_PADDING_PRESETS,
	COLLAPSIBLE_RADIUS_PRESETS,
	type CollapsibleConfig,
} from "@/registry/component-presets/collapsible-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { setRadiusClass } from "./transform-variants"

export function transformCollapsibleCode(
	sourceCode: string,
	config?: Partial<CollapsibleConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"collapsible.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const contentLit = source
		.getFunction("CollapsibleContent")
		?.getDescendantsOfKind(SyntaxKind.CallExpression)
		.find((call) => call.getExpression().getText() === "cn")
		?.getArguments()[0]
		?.asKind(SyntaxKind.StringLiteral)

	if (!contentLit) return source.getText()

	const { radius, padding } = config
	let value = contentLit.getLiteralValue()

	if (radius) {
		value = setRadiusClass(value, COLLAPSIBLE_RADIUS_PRESETS[radius])
	}

	if (padding) {
		const px = COLLAPSIBLE_PADDING_PRESETS[padding]
		if (/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/.test(value)) {
			value = value
				.replace(/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` p-[${px}px]`)
				.trim()
		} else {
			value = `${value} p-[${px}px]`.trim()
		}
	}

	contentLit.setLiteralValue(value)

	return source.getText()
}
