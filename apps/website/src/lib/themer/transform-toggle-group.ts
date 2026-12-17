import {
	TOGGLE_PADDING_PRESETS,
	TOGGLE_RADIUS_PRESETS,
	type ToggleConfig,
} from "@/registry/component-presets/toggle-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"

function radiusToken(px: number) {
	if (px >= 999) return "full"
	if (px === 0) return "none"
	return `[${px}px]`
}

export function transformToggleGroupCode(
	sourceCode: string,
	config?: Partial<ToggleConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"toggle-group.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { size, variant, radius, padding } = config
	const effectiveSize = size ?? "md"

	// Update ToggleGroupContext default values.
	const contextDefaults = source
		.getVariableDeclaration("ToggleGroupContext")
		?.getInitializerIfKind(SyntaxKind.CallExpression)
		?.getArguments()[0]
		?.asKind(SyntaxKind.ObjectLiteralExpression)
	if (size) {
		contextDefaults
			?.getProperty("size")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.setInitializer(JSON.stringify(size))
	}
	if (variant) {
		contextDefaults
			?.getProperty("variant")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.setInitializer(JSON.stringify(variant))
	}

	// Update ToggleGroup destructured default props.
	const groupParams = source
		.getFunction("ToggleGroup")
		?.getParameters()[0]
		?.getNameNode()
		.asKind(SyntaxKind.ObjectBindingPattern)
	for (const element of groupParams?.getElements() ?? []) {
		const name = element.getName()
		if (name === "size" && size) element.setInitializer(JSON.stringify(size))
		if (name === "variant" && variant)
			element.setInitializer(JSON.stringify(variant))
	}

	// Update ToggleGroup & ToggleGroupItem rounding and padding classes.
	if (radius) {
		const token = radiusToken(TOGGLE_RADIUS_PRESETS[radius][effectiveSize])
		for (const lit of source.getDescendantsOfKind(SyntaxKind.StringLiteral)) {
			const val = lit.getLiteralValue()
			if (val === "rounded-lg") {
				lit.setLiteralValue(`rounded-${token}`)
			} else if (val === "first:rounded-l-md last:rounded-r-md") {
				lit.setLiteralValue(`first:rounded-l-${token} last:rounded-r-${token}`)
			} else if (val === "first:rounded-t-md last:rounded-b-md") {
				lit.setLiteralValue(`first:rounded-t-${token} last:rounded-b-${token}`)
			}
		}
	}

	if (padding) {
		const px = TOGGLE_PADDING_PRESETS[padding][effectiveSize]
		const itemBase = source
			.getFunction("ToggleGroupItem")
			?.getDescendantsOfKind(SyntaxKind.StringLiteral)
			.find((lit) => lit.getLiteralValue().includes("shrink-0 focus:z-10"))
		if (itemBase) {
			const val = itemBase
				.getLiteralValue()
				.replace(/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, "")
				.trim()
			itemBase.setLiteralValue(`${val} px-[${px}px]`)
		}
	}

	return source.getText()
}
