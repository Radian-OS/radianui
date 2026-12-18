import {
	ALERT_DIALOG_FOOTER_PADDING_PRESETS,
	ALERT_DIALOG_PADDING_PRESETS,
	ALERT_DIALOG_RADIUS_PRESETS,
	type AlertDialogConfig,
} from "@/registry/component-presets/alert-dialog-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { getVariantCall, setRadiusClass } from "./transform-variants"

export function transformAlertDialogCode(
	sourceCode: string,
	config?: Partial<AlertDialogConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"alert-dialog.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { backdrop, radius, padding } = config

	if (backdrop) {
		getVariantCall(source, "alertDialogOverlayVariants")
			?.getArguments()[1]
			?.asKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("defaultVariants")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("backdrop")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.setInitializer(JSON.stringify(backdrop))

		const overlayParams = source
			.getFunction("AlertDialogOverlay")
			?.getParameters()[0]
			?.getNameNode()
			.asKind(SyntaxKind.ObjectBindingPattern)
		for (const element of overlayParams?.getElements() ?? []) {
			if (element.getName() === "backdrop") {
				element.setInitializer(JSON.stringify(backdrop))
			}
		}
	}

	if (radius) {
		const contentLit = source
			.getFunction("AlertDialogContent")
			?.getDescendantsOfKind(SyntaxKind.StringLiteral)
			.find((lit) => lit.getLiteralValue().includes("max-w-lg"))
		if (contentLit) {
			contentLit.setLiteralValue(
				setRadiusClass(
					contentLit.getLiteralValue(),
					ALERT_DIALOG_RADIUS_PRESETS[radius]
				)
			)
		}
	}

	if (padding) {
		const headerPx = ALERT_DIALOG_PADDING_PRESETS[padding]
		const footerPx = ALERT_DIALOG_FOOTER_PADDING_PRESETS[padding]

		const headerLit = source
			.getFunction("AlertDialogHeader")
			?.getDescendantsOfKind(SyntaxKind.StringLiteral)
			.find((lit) => lit.getLiteralValue().includes("space-y-1"))
		if (headerLit) {
			headerLit.setLiteralValue(
				headerLit
					.getLiteralValue()
					.replace(
						/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
						` p-[${headerPx}px]`
					)
					.trim()
			)
		}

		const footerLit = source
			.getFunction("AlertDialogFooter")
			?.getDescendantsOfKind(SyntaxKind.StringLiteral)
			.find((lit) => lit.getLiteralValue().includes("border-t"))
		if (footerLit) {
			footerLit.setLiteralValue(
				footerLit
					.getLiteralValue()
					.replace(
						/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
						` p-[${footerPx}px]`
					)
					.trim()
			)
		}
	}

	return source.getText()
}
