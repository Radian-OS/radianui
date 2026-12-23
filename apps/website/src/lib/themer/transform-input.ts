import {
	INPUT_PADDING_PRESETS,
	INPUT_RADIUS_PRESETS,
	type InputConfig,
} from "@/registry/component-presets/input-presets"
import { Project, ScriptKind } from "ts-morph"
import {
	getVariantCall,
	setSizeStyles,
	setVariantDefaults,
} from "./transform-variants"

export function transformInputCode(
	sourceCode: string,
	config?: Partial<InputConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"input.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const input = getVariantCall(source, "inputVariants")
	const addon = getVariantCall(source, "inputAddonVariants")
	const wrapper = getVariantCall(source, "inputWrapperVariants")
	const { size, radius, padding } = config

	setVariantDefaults(input, size)
	setVariantDefaults(addon, size)
	setVariantDefaults(wrapper, size)

	const radii = radius ? INPUT_RADIUS_PRESETS[radius] : undefined
	const paddings = padding ? INPUT_PADDING_PRESETS[padding] : undefined
	setSizeStyles(input, radii, paddings)
	setSizeStyles(addon, radii, paddings)

	return source.getText()
}
