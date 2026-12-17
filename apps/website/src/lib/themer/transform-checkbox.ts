import {
	CHECKBOX_RADIUS_PRESETS,
	type CheckboxConfig,
} from "@/registry/component-presets/checkbox-presets"
import { Project, ScriptKind } from "ts-morph"
import {
	getVariantCall,
	setSizeStyles,
	setVariantDefaults,
} from "./transform-variants"

export function transformCheckboxCode(
	sourceCode: string,
	config?: Partial<CheckboxConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"checkbox.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const checkbox = getVariantCall(source, "checkboxVariants")
	const { size, radius } = config

	setVariantDefaults(checkbox, size)
	setSizeStyles(checkbox, radius ? CHECKBOX_RADIUS_PRESETS[radius] : undefined)

	return source.getText()
}
