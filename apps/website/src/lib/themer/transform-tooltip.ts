import {
	TOOLTIP_PADDING_PRESETS,
	TOOLTIP_PY_PRESETS,
	TOOLTIP_RADIUS_PRESETS,
	type TooltipConfig,
} from "@/registry/component-presets/tooltip-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { getVariantCall, setRadiusClass } from "./transform-variants"

export function transformTooltipCode(
	sourceCode: string,
	config?: Partial<TooltipConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"tooltip.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const call = getVariantCall(source, "tooltipContentVariants")
	if (!call) return source.getText()

	const { theme, radius, padding } = config

	if (theme) {
		call
			.getArguments()[1]
			?.asKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("defaultVariants")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("theme")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.setInitializer(JSON.stringify(theme))

		const contentFn = source.getFunction("TooltipContent")
		const params = contentFn
			?.getParameters()[0]
			?.getNameNode()
			.asKind(SyntaxKind.ObjectBindingPattern)
		for (const element of params?.getElements() ?? []) {
			if (element.getName() === "theme") {
				element.setInitializer(JSON.stringify(theme))
			}
		}
	}

	const baseLit = call.getArguments()[0]?.asKind(SyntaxKind.StringLiteral)
	if (baseLit) {
		let value = baseLit.getLiteralValue()

		if (radius) {
			value = setRadiusClass(value, TOOLTIP_RADIUS_PRESETS[radius])
		}

		if (padding) {
			const px = TOOLTIP_PADDING_PRESETS[padding]
			const py = TOOLTIP_PY_PRESETS[padding]
			value = value
				.replace(/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` px-[${px}px]`)
				.replace(/(?:^|\s)py-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` py-[${py}px]`)
				.trim()
		}

		baseLit.setLiteralValue(value)
	}

	return source.getText()
}
