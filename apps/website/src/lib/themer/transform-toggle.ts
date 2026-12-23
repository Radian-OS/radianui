import {
	TOGGLE_PADDING_PRESETS,
	TOGGLE_RADIUS_PRESETS,
	type ToggleConfig,
} from "@/registry/component-presets/toggle-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import {
	getVariantCall,
	setSizeStyles,
	setVariantDefaults,
} from "./transform-variants"

export function transformToggleCode(
	sourceCode: string,
	config?: Partial<ToggleConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"toggle.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const toggle = getVariantCall(source, "toggleVariants")
	const { size, variant, radius, padding } = config

	setVariantDefaults(toggle, size, variant)
	setSizeStyles(
		toggle,
		radius ? TOGGLE_RADIUS_PRESETS[radius] : undefined,
		padding ? TOGGLE_PADDING_PRESETS[padding] : undefined
	)

	// Keep Toggle's destructured default props in sync with defaultVariants.
	const params = source
		.getFunction("Toggle")
		?.getParameters()[0]
		?.getNameNode()
		.asKind(SyntaxKind.ObjectBindingPattern)
	for (const element of params?.getElements() ?? []) {
		const name = element.getName()
		if (name === "size" && size) element.setInitializer(JSON.stringify(size))
		if (name === "variant" && variant)
			element.setInitializer(JSON.stringify(variant))
	}

	return source.getText()
}
