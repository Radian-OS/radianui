import {
	SWITCH_RADIUS_PRESETS,
	SWITCH_THUMB_RADIUS_PRESETS,
	type SwitchConfig,
} from "@/registry/component-presets/switch-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import {
	getVariantCall,
	setRadiusClass,
	setVariantDefaults,
} from "./transform-variants"

function setShapeDefault(
	call: ReturnType<typeof getVariantCall>,
	shape?: string
) {
	if (!shape) return
	call
		?.getArguments()[1]
		?.asKind(SyntaxKind.ObjectLiteralExpression)
		?.getProperty("defaultVariants")
		?.asKind(SyntaxKind.PropertyAssignment)
		?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
		?.getProperty("shape")
		?.asKind(SyntaxKind.PropertyAssignment)
		?.setInitializer(JSON.stringify(shape))
}

function setSquareRadius(
	call: ReturnType<typeof getVariantCall>,
	radius: number
) {
	const squareClasses = call
		?.getArguments()[1]
		?.asKind(SyntaxKind.ObjectLiteralExpression)
		?.getProperty("variants")
		?.asKind(SyntaxKind.PropertyAssignment)
		?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
		?.getProperty("shape")
		?.asKind(SyntaxKind.PropertyAssignment)
		?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
		?.getProperty("square")
		?.asKind(SyntaxKind.PropertyAssignment)
		?.getInitializerIfKind(SyntaxKind.StringLiteral)

	if (squareClasses) {
		squareClasses.setLiteralValue(
			setRadiusClass(squareClasses.getLiteralValue(), radius)
		)
	}
}

export function transformSwitchCode(
	sourceCode: string,
	config?: Partial<SwitchConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"switch.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const switchCall = getVariantCall(source, "switchVariants")
	const thumbCall = getVariantCall(source, "switchThumbVariants")
	const { size, shape, radius } = config

	setVariantDefaults(switchCall, size)
	setVariantDefaults(thumbCall, size)
	setShapeDefault(switchCall, shape)
	setShapeDefault(thumbCall, shape)

	if (radius) {
		setSquareRadius(switchCall, SWITCH_RADIUS_PRESETS[radius])
		setSquareRadius(thumbCall, SWITCH_THUMB_RADIUS_PRESETS[radius])
	}

	return source.getText()
}
