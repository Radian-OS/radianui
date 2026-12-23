import { type SpinnerConfig } from "@/registry/component-presets/spinner-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"

export function transformSpinnerCode(
	sourceCode: string,
	config?: Partial<SpinnerConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"spinner.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { size, variant } = config

	const params = source
		.getFunction("Spinner")
		?.getParameters()[0]
		?.getNameNode()
		.asKind(SyntaxKind.ObjectBindingPattern)

	for (const element of params?.getElements() ?? []) {
		const name = element.getName()
		if (name === "size" && size !== undefined) {
			element.setInitializer(String(size))
		}
		if (name === "variant" && variant !== undefined) {
			element.setInitializer(JSON.stringify(variant))
		}
	}

	return source.getText()
}
