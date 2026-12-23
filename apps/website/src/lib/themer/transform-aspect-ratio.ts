import {
	ASPECT_RATIO_PRESETS,
	ASPECT_RATIO_RADIUS_PRESETS,
	type AspectRatioConfig,
} from "@/registry/component-presets/aspect-ratio-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { setRadiusClass } from "./transform-variants"

export function transformAspectRatioCode(
	sourceCode: string,
	config?: Partial<AspectRatioConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"aspect-ratio.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const fn = source.getFunction("AspectRatio")
	if (!fn) return source.getText()

	const { radius, ratio } = config

	if (radius) {
		const r = ASPECT_RATIO_RADIUS_PRESETS[radius]
		const cnCall = fn
			.getDescendantsOfKind(SyntaxKind.CallExpression)
			.find((call) => call.getExpression().getText() === "cn")

		if (cnCall) {
			const firstArg = cnCall.getArguments()[0]
			const classLit = firstArg?.asKind(SyntaxKind.StringLiteral)
			if (classLit) {
				let value = classLit.getLiteralValue()
				if (!value.includes("overflow-hidden")) {
					value = `${value} overflow-hidden`.trim()
				}
				classLit.setLiteralValue(setRadiusClass(value, r))
			} else {
				cnCall.insertArgument(
					0,
					JSON.stringify(setRadiusClass("overflow-hidden", r))
				)
			}
		}
	}

	if (ratio) {
		const preset = ASPECT_RATIO_PRESETS.find((entry) => entry.value === ratio)
		if (preset) {
			const paramPattern = fn
				.getParameters()[0]
				?.getNameNode()
				.asKind(SyntaxKind.ObjectBindingPattern)
			const existing = paramPattern
				?.getElements()
				.find((el) => el.getName() === "ratio")
			if (existing) {
				existing.setInitializer(preset.expr)
			} else if (paramPattern) {
				const text = paramPattern.getText()
				paramPattern.replaceWithText(
					text.replace("{", `{ ratio = ${preset.expr},`)
				)
			}

			const jsxEl = fn
				.getDescendantsOfKind(SyntaxKind.JsxSelfClosingElement)
				.find((el) => el.getTagNameNode().getText() === "AspectRatioPrimitive")
			if (jsxEl && !jsxEl.getAttribute("ratio")) {
				jsxEl.insertAttribute(1, { name: "ratio", initializer: "{ratio}" })
			}
		}
	}

	return source.getText()
}
