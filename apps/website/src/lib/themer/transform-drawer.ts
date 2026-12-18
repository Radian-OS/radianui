import {
	DRAWER_PADDING_PRESETS,
	DRAWER_RADIUS_PRESETS,
	type DrawerConfig,
} from "@/registry/component-presets/drawer-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { getVariantCall, setRadiusClass } from "./transform-variants"

function radiusToken(px: number) {
	if (px >= 999) return "full"
	if (px === 0) return "none"
	return `[${px}px]`
}

function setDefaultProp(
	call: ReturnType<typeof getVariantCall>,
	propName: string,
	value?: string
) {
	if (!value) return
	call
		?.getArguments()[1]
		?.asKind(SyntaxKind.ObjectLiteralExpression)
		?.getProperty("defaultVariants")
		?.asKind(SyntaxKind.PropertyAssignment)
		?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
		?.getProperty(propName)
		?.asKind(SyntaxKind.PropertyAssignment)
		?.setInitializer(JSON.stringify(value))
}

export function transformDrawerCode(
	sourceCode: string,
	config?: Partial<DrawerConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"drawer.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const drawerCall = getVariantCall(source, "drawerVariants")
	const backdropCall = getVariantCall(source, "backdropVariants")
	const handleCall = getVariantCall(source, "handleVariants")
	const { variant, backdrop, direction, radius, padding } = config

	setDefaultProp(drawerCall, "variant", variant)
	setDefaultProp(drawerCall, "direction", direction)
	setDefaultProp(backdropCall, "backdrop", backdrop)
	setDefaultProp(handleCall, "direction", direction)

	const drawerParams = source
		.getFunction("Drawer")
		?.getParameters()[0]
		?.getNameNode()
		.asKind(SyntaxKind.ObjectBindingPattern)
	for (const element of drawerParams?.getElements() ?? []) {
		const name = element.getName()
		if (name === "variant" && variant)
			element.setInitializer(JSON.stringify(variant))
		if (name === "backdrop" && backdrop)
			element.setInitializer(JSON.stringify(backdrop))
		if (name === "direction" && direction)
			element.setInitializer(JSON.stringify(direction))
	}

	const drawerOptions = drawerCall
		?.getArguments()[1]
		?.asKind(SyntaxKind.ObjectLiteralExpression)

	if (radius) {
		const px = DRAWER_RADIUS_PRESETS[radius]
		const token = radiusToken(px)
		const variantObj = drawerOptions
			?.getProperty("variants")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("variant")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)

		for (const key of ["float", "rounded"]) {
			const lit = variantObj
				?.getProperty(key)
				?.asKind(SyntaxKind.PropertyAssignment)
				?.getInitializerIfKind(SyntaxKind.StringLiteral)
			if (lit) {
				lit.setLiteralValue(setRadiusClass(lit.getLiteralValue(), px))
			}
		}

		const compoundVariants = drawerOptions
			?.getProperty("compoundVariants")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression)
		for (const item of compoundVariants?.getElements() ?? []) {
			const obj = item.asKind(SyntaxKind.ObjectLiteralExpression)
			const classProp = obj
				?.getProperty("className")
				?.asKind(SyntaxKind.PropertyAssignment)
				?.getInitializerIfKind(SyntaxKind.StringLiteral)
			if (!classProp) continue
			const val = classProp.getLiteralValue()
			if (/^rounded-[tblr]-/.test(val)) {
				classProp.setLiteralValue(
					val.replace(
						/^rounded-([tblr])-(?:\[[^\]]+\]|[\w-]+)/,
						`rounded-$1-${token}`
					)
				)
			}
		}
	}

	if (padding) {
		const px = DRAWER_PADDING_PRESETS[padding]
		const handleFalse = drawerOptions
			?.getProperty("variants")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("handle")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("false")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.StringLiteral)
		if (handleFalse) {
			handleFalse.setLiteralValue(`p-[${px}px]`)
		}
	}

	return source.getText()
}
