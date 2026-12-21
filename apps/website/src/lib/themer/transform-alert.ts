import {
	ALERT_PADDING_PRESETS,
	ALERT_RADIUS_PRESETS,
	type AlertConfig,
} from "@/registry/component-presets/alert-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import {
	getVariantCall,
	setRadiusClass,
	setVariantDefaults,
} from "./transform-variants"

export function transformAlertCode(
	sourceCode: string,
	config?: Partial<AlertConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"alert.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const alert = getVariantCall(source, "alertVariants")
	const { variant, radius, padding } = config

	setVariantDefaults(alert, undefined, variant)

	// Keep Alert's destructured default `variant = "soft"` in sync.
	if (variant) {
		const params = source
			.getFunction("Alert")
			?.getParameters()[0]
			?.getNameNode()
			.asKind(SyntaxKind.ObjectBindingPattern)
		for (const element of params?.getElements() ?? []) {
			if (element.getName() === "variant") {
				element.setInitializer(JSON.stringify(variant))
			}
		}
	}

	const baseClasses = alert?.getArguments()[0]?.asKind(SyntaxKind.StringLiteral)
	if (baseClasses) {
		let value = baseClasses.getLiteralValue()
		if (radius) {
			value = setRadiusClass(value, ALERT_RADIUS_PRESETS[radius])
		}
		if (padding) {
			const px = ALERT_PADDING_PRESETS[padding]
			value = value
				.replace(/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` p-[${px}px]`)
				.trim()
		}
		baseClasses.setLiteralValue(value)
	}

	return source.getText()
}
