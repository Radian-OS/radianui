import {
	INPUT_PADDING_PRESETS,
	INPUT_RADIUS_PRESETS,
	type InputConfig,
} from "@/registry/component-presets/input-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"

function radiusClass(px: number) {
	if (px >= 999) return "rounded-full"
	if (px === 0) return "rounded-none"
	return `rounded-[${px}px]`
}

export function transformCurrencyInputCode(
	sourceCode: string,
	config?: Partial<InputConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"currency-input.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { size, radius, padding } = config
	const effectiveSize = size ?? "md"
	const fn = source.getFunction("CurrencyInput")

	if (size) {
		const params = fn
			?.getParameters()[0]
			?.getNameNode()
			.asKind(SyntaxKind.ObjectBindingPattern)
		for (const element of params?.getElements() ?? []) {
			if (element.getName() === "size") {
				element.setInitializer(JSON.stringify(size))
			}
		}
	}

	const overrides: string[] = []
	if (radius) {
		overrides.push(radiusClass(INPUT_RADIUS_PRESETS[radius][effectiveSize]))
	}
	if (padding) {
		overrides.push(`px-[${INPUT_PADDING_PRESETS[padding][effectiveSize]}px]`)
	}

	if (overrides.length > 0) {
		const cnCall = fn
			?.getDescendantsOfKind(SyntaxKind.CallExpression)
			.find((call) => call.getExpression().getText() === "cn")
		if (cnCall && cnCall.getArguments().length >= 2) {
			cnCall.insertArgument(1, JSON.stringify(overrides.join(" ")))
		}
	}

	return source.getText()
}
