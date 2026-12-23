import {
	RESIZABLE_HANDLE_RADIUS_PRESETS,
	RESIZABLE_RADIUS_PRESETS,
	type ResizableConfig,
} from "@/registry/component-presets/resizable-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { setRadiusClass } from "./transform-variants"

export function transformResizableCode(
	sourceCode: string,
	config?: Partial<ResizableConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"resizable.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { radius, withHandle } = config

	if (radius) {
		const groupRadius = RESIZABLE_RADIUS_PRESETS[radius]
		const handleRadius = RESIZABLE_HANDLE_RADIUS_PRESETS[radius]

		const groupLit = source
			.getFunction("ResizableGroup")
			?.getDescendantsOfKind(SyntaxKind.CallExpression)
			.find((call) => call.getExpression().getText() === "cn")
			?.getArguments()[0]
			?.asKind(SyntaxKind.StringLiteral)

		if (groupLit) {
			let value = groupLit.getLiteralValue()
			if (!value.includes("overflow-hidden")) {
				value = `${value} overflow-hidden`.trim()
			}
			groupLit.setLiteralValue(setRadiusClass(value, groupRadius))
		}

		for (const lit of source
			.getFunction("ResizableSeparator")
			?.getDescendantsOfKind(SyntaxKind.StringLiteral) ?? []) {
			const val = lit.getLiteralValue()
			if (val.includes("h-4 w-3") && val.includes("rounded-")) {
				lit.setLiteralValue(setRadiusClass(val, handleRadius))
			}
		}
	}

	if (withHandle !== undefined) {
		const params = source
			.getFunction("ResizableSeparator")
			?.getParameters()[0]
			?.getNameNode()
			.asKind(SyntaxKind.ObjectBindingPattern)
		for (const element of params?.getElements() ?? []) {
			if (element.getName() === "withHandle") {
				element.setInitializer(String(withHandle))
			}
		}
	}

	return source.getText()
}
