import { type RadioGroupConfig } from "@/registry/component-presets/radio-group-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { getVariantCall, setVariantDefaults } from "./transform-variants"

export function transformRadioGroupCode(
	sourceCode: string,
	config?: Partial<RadioGroupConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"radio-group.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const radioItem = getVariantCall(source, "radioItemVariants")
	const { size } = config

	setVariantDefaults(radioItem, size)

	// Keep RadioGroup's destructured `size = "sm"` default prop in sync.
	if (size) {
		const params = source
			.getFunction("RadioGroup")
			?.getParameters()[0]
			?.getNameNode()
			.asKind(SyntaxKind.ObjectBindingPattern)
		for (const element of params?.getElements() ?? []) {
			if (element.getName() === "size") {
				element.setInitializer(JSON.stringify(size))
			}
		}
	}

	return source.getText()
}
