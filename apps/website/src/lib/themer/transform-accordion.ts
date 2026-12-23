import {
	ACCORDION_PADDING_PRESETS,
	ACCORDION_RADIUS_PRESETS,
	type AccordionConfig,
} from "@/registry/component-presets/accordion-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import {
	getVariantCall,
	setRadiusClass,
	setVariantDefaults,
} from "./transform-variants"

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

function getVariantLiteral(
	call: ReturnType<typeof getVariantCall>,
	variantKey: string
) {
	return call
		?.getArguments()[1]
		?.asKind(SyntaxKind.ObjectLiteralExpression)
		?.getProperty("variants")
		?.asKind(SyntaxKind.PropertyAssignment)
		?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
		?.getProperty("variant")
		?.asKind(SyntaxKind.PropertyAssignment)
		?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
		?.getProperty(variantKey)
		?.asKind(SyntaxKind.PropertyAssignment)
		?.getInitializerIfKind(SyntaxKind.StringLiteral)
}

export function transformAccordionCode(
	sourceCode: string,
	config?: Partial<AccordionConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"accordion.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const rootCall = getVariantCall(source, "accordionVariants")
	const itemCall = getVariantCall(source, "accordionItemVariants")
	const triggerCall = getVariantCall(source, "accordionTriggerVariants")
	const contentInnerCall = getVariantCall(
		source,
		"accordionContentInnerVariants"
	)
	const { variant, indicator, radius, padding } = config

	setVariantDefaults(rootCall, undefined, variant)
	setVariantDefaults(itemCall, undefined, variant)
	setVariantDefaults(triggerCall, undefined, variant)
	setVariantDefaults(contentInnerCall, undefined, variant)
	setDefaultProp(triggerCall, "indicator", indicator)

	// Keep Accordion's destructured default props and fallback literals in sync.
	const accordionFn = source.getFunction("Accordion")
	const params = accordionFn
		?.getParameters()[0]
		?.getNameNode()
		.asKind(SyntaxKind.ObjectBindingPattern)
	for (const element of params?.getElements() ?? []) {
		const name = element.getName()
		if (name === "variant" && variant)
			element.setInitializer(JSON.stringify(variant))
		if (name === "indicator" && indicator)
			element.setInitializer(JSON.stringify(indicator))
	}
	for (const expr of accordionFn?.getDescendantsOfKind(
		SyntaxKind.BinaryExpression
	) ?? []) {
		if (expr.getOperatorToken().getText() !== "??") continue
		const left = expr.getLeft().getText()
		const right = expr.getRight().asKind(SyntaxKind.StringLiteral)
		if (left === "variant" && variant && right) {
			right.setLiteralValue(variant)
		}
		if (left === "indicator" && indicator && right) {
			right.setLiteralValue(indicator)
		}
	}

	if (radius) {
		const px = ACCORDION_RADIUS_PRESETS[radius]
		const token = radiusToken(px)

		const tableRoot = getVariantLiteral(rootCall, "table")
		if (tableRoot) {
			tableRoot.setLiteralValue(setRadiusClass(tableRoot.getLiteralValue(), px))
		}

		const boxItem = getVariantLiteral(itemCall, "box")
		if (boxItem) {
			boxItem.setLiteralValue(setRadiusClass(boxItem.getLiteralValue(), px))
		}

		const tableItem = getVariantLiteral(itemCall, "table")
		if (tableItem) {
			tableItem.setLiteralValue(
				tableItem
					.getLiteralValue()
					.replace(
						/first:rounded-t-(?:\[[^\]]+\]|[\w-]+)/,
						`first:rounded-t-${token}`
					)
					.replace(
						/last:rounded-b-(?:\[[^\]]+\]|[\w-]+)/,
						`last:rounded-b-${token}`
					)
			)
		}
	}

	if (padding) {
		const px = ACCORDION_PADDING_PRESETS[padding]
		for (const lit of triggerCall?.getDescendantsOfKind(
			SyntaxKind.StringLiteral
		) ?? []) {
			const val = lit.getLiteralValue()
			if (val === "p-2.5") lit.setLiteralValue(`p-[${px}px]`)
			else if (val === "px-0 py-2.5") lit.setLiteralValue(`px-0 py-[${px}px]`)
		}
		for (const lit of contentInnerCall?.getDescendantsOfKind(
			SyntaxKind.StringLiteral
		) ?? []) {
			const val = lit.getLiteralValue()
			if (val === "px-2.5 pb-2.5")
				lit.setLiteralValue(`px-[${px}px] pb-[${px}px]`)
			else if (val === "px-0 pb-2.5") lit.setLiteralValue(`px-0 pb-[${px}px]`)
		}
	}

	return source.getText()
}
