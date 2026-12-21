import {
	POPOVER_PADDING_PRESETS,
	POPOVER_RADIUS_PRESETS,
	type PopoverConfig,
} from "@/registry/component-presets/popover-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { setRadiusClass } from "./transform-variants"

export function transformPopoverCode(
	sourceCode: string,
	config?: Partial<PopoverConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"popover.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { radius, padding } = config

	const contentLit = source
		.getFunction("PopoverContent")
		?.getDescendantsOfKind(SyntaxKind.CallExpression)
		.find((call) => call.getExpression().getText() === "cn")
		?.getArguments()[0]
		?.asKind(SyntaxKind.StringLiteral)

	if (!contentLit) return source.getText()

	let value = contentLit.getLiteralValue()

	if (radius) {
		value = setRadiusClass(value, POPOVER_RADIUS_PRESETS[radius])
	}

	if (padding) {
		const px = POPOVER_PADDING_PRESETS[padding]
		value = value
			.replace(/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` p-[${px}px]`)
			.trim()
	}

	contentLit.setLiteralValue(value)

	return source.getText()
}
