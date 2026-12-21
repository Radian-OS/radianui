import {
	DIALOG_PADDING_PRESETS,
	DIALOG_RADIUS_PRESETS,
	type DialogConfig,
} from "@/registry/component-presets/dialog-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { getVariantCall, setRadiusClass } from "./transform-variants"

export function transformDialogCode(
	sourceCode: string,
	config?: Partial<DialogConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"dialog.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { backdrop, closeButton, radius, padding } = config

	if (backdrop) {
		getVariantCall(source, "dialogOverlayVariants")
			?.getArguments()[1]
			?.asKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("defaultVariants")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("backdrop")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.setInitializer(JSON.stringify(backdrop))

		const overlayParams = source
			.getFunction("DialogOverlay")
			?.getParameters()[0]
			?.getNameNode()
			.asKind(SyntaxKind.ObjectBindingPattern)
		for (const element of overlayParams?.getElements() ?? []) {
			if (element.getName() === "backdrop") {
				element.setInitializer(JSON.stringify(backdrop))
			}
		}
	}

	const contentFn = source.getFunction("DialogContent")

	if (closeButton) {
		const contentParams = contentFn
			?.getParameters()[0]
			?.getNameNode()
			.asKind(SyntaxKind.ObjectBindingPattern)
		for (const element of contentParams?.getElements() ?? []) {
			if (element.getName() === "closeButton") {
				element.setInitializer(JSON.stringify(closeButton))
			}
		}
	}

	if (radius || padding) {
		const contentLit = contentFn
			?.getDescendantsOfKind(SyntaxKind.StringLiteral)
			.find((lit) => lit.getLiteralValue().includes("max-w-lg"))
		if (contentLit) {
			let value = contentLit.getLiteralValue()
			if (radius) {
				value = setRadiusClass(value, DIALOG_RADIUS_PRESETS[radius])
			}
			if (padding) {
				const px = DIALOG_PADDING_PRESETS[padding]
				value = value
					.replace(/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` p-[${px}px]`)
					.trim()
			}
			contentLit.setLiteralValue(value)
		}
	}

	return source.getText()
}
