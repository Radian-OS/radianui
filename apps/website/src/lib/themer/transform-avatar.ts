import {
	AVATAR_RADIUS_PRESETS,
	type AvatarConfig,
	type AvatarSize,
} from "@/registry/component-presets/avatar-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import {
	getVariantCall,
	setRadiusClass,
	setVariantDefaults,
} from "./transform-variants"

export function transformAvatarCode(
	sourceCode: string,
	config?: Partial<AvatarConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"avatar.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const avatar = getVariantCall(source, "avatarVariants")
	const status = getVariantCall(source, "avatarStatusVariants")
	const { size, rounded, radius } = config

	setVariantDefaults(avatar, size)
	setVariantDefaults(status, size)

	if (rounded) {
		avatar
			?.getArguments()[1]
			?.asKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("defaultVariants")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("rounded")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.setInitializer(JSON.stringify(rounded))
	}

	// Keep Avatar's destructured default props in sync with defaultVariants.
	const avatarParams = source
		.getFunction("Avatar")
		?.getParameters()[0]
		?.getNameNode()
		.asKind(SyntaxKind.ObjectBindingPattern)
	for (const element of avatarParams?.getElements() ?? []) {
		const name = element.getName()
		if (name === "size" && size) element.setInitializer(JSON.stringify(size))
		if (name === "rounded" && rounded)
			element.setInitializer(JSON.stringify(rounded))
	}

	if (radius) {
		const radii = AVATAR_RADIUS_PRESETS[radius]
		const compoundVariants = avatar
			?.getArguments()[1]
			?.asKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("compoundVariants")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ArrayLiteralExpression)

		for (const item of compoundVariants?.getElements() ?? []) {
			const obj = item.asKind(SyntaxKind.ObjectLiteralExpression)
			const roundedProp = obj
				?.getProperty("rounded")
				?.asKind(SyntaxKind.PropertyAssignment)
				?.getInitializerIfKind(SyntaxKind.StringLiteral)
				?.getLiteralValue()
			const sizeProp = obj
				?.getProperty("size")
				?.asKind(SyntaxKind.PropertyAssignment)
				?.getInitializerIfKind(SyntaxKind.StringLiteral)
				?.getLiteralValue() as AvatarSize | undefined
			const classProp = obj
				?.getProperty("className")
				?.asKind(SyntaxKind.PropertyAssignment)
				?.getInitializerIfKind(SyntaxKind.StringLiteral)

			if (roundedProp !== "square" || !sizeProp || !classProp) continue
			const nextRadius = radii[sizeProp]
			if (nextRadius !== undefined) {
				classProp.setLiteralValue(
					setRadiusClass(classProp.getLiteralValue(), nextRadius)
				)
			}
		}
	}

	return source.getText()
}
