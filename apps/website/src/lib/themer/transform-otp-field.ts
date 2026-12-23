import {
	OTP_FIELD_RADIUS_PRESETS,
	type OTPFieldConfig,
} from "@/registry/component-presets/otp-field-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import {
	getVariantCall,
	setSizeStyles,
	setVariantDefaults,
} from "./transform-variants"

export function transformOtpFieldCode(
	sourceCode: string,
	config?: Partial<OTPFieldConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"otp-field.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const otpInput = getVariantCall(source, "otpInputVariants")
	const { size, radius } = config

	setVariantDefaults(otpInput, size)
	setSizeStyles(otpInput, radius ? OTP_FIELD_RADIUS_PRESETS[radius] : undefined)

	// Keep OTPField's destructured `const { size = "lg" } = props` default in sync.
	if (size) {
		const otpFieldFn = source.getFunction("OTPField")
		for (const decl of otpFieldFn?.getVariableDeclarations() ?? []) {
			const pattern = decl.getNameNode().asKind(SyntaxKind.ObjectBindingPattern)
			for (const element of pattern?.getElements() ?? []) {
				if (element.getName() === "size") {
					element.setInitializer(JSON.stringify(size))
				}
			}
		}
	}

	return source.getText()
}
