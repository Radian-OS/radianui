import {
	SELECT_PADDING_PRESETS,
	SELECT_RADIUS_PRESETS,
	type SelectConfig,
} from "@/registry/component-presets/select-presets"
import { Project, ScriptKind } from "ts-morph"
import {
	getVariantCall,
	setSizeStyles,
	setVariantDefaults,
} from "./transform-variants"

export function transformSelectCode(
	sourceCode: string,
	config?: Partial<SelectConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"select.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const trigger = getVariantCall(source, "selectTriggerVariants")
	const { size, radius, padding } = config

	setVariantDefaults(trigger, size)
	setSizeStyles(
		trigger,
		radius ? SELECT_RADIUS_PRESETS[radius] : undefined,
		padding ? SELECT_PADDING_PRESETS[padding] : undefined
	)

	return source.getText()
}
