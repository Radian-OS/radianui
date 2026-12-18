import {
	TEXT_AREA_PADDING_PRESETS,
	TEXT_AREA_PY_PRESETS,
	TEXT_AREA_RADIUS_PRESETS,
	type TextAreaConfig,
} from "@/registry/component-presets/text-area-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { getVariantCall, setRadiusClass } from "./transform-variants"

export function transformTextAreaCode(
	sourceCode: string,
	config?: Partial<TextAreaConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"text-area.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const call = getVariantCall(source, "textareaStyles")
	if (!call) return source.getText()

	const { radius, padding } = config

	if (padding) {
		const px = TEXT_AREA_PADDING_PRESETS[padding]
		const py = TEXT_AREA_PY_PRESETS[padding]
		const baseLit = call.getArguments()[0]?.asKind(SyntaxKind.StringLiteral)
		if (baseLit) {
			const updated = baseLit
				.getLiteralValue()
				.replace(/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` px-[${px}px]`)
				.replace(/(?:^|\s)py-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` py-[${py}px]`)
				.trim()
			baseLit.setLiteralValue(updated)
		}
	}

	if (radius) {
		const r = TEXT_AREA_RADIUS_PRESETS[radius]
		const roundedLit = call
			.getArguments()[1]
			?.asKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("variants")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("rounded")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("rounded")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.StringLiteral)
		if (roundedLit) {
			roundedLit.setLiteralValue(
				setRadiusClass(roundedLit.getLiteralValue(), r)
			)
		}
	}

	return source.getText()
}
