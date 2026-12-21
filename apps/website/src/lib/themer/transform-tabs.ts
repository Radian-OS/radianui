import {
	TABS_PADDING_PRESETS,
	TABS_RADIUS_PRESETS,
	TABS_TRIGGER_PY_PRESETS,
	TABS_TRIGGER_RADIUS_PRESETS,
	type TabsConfig,
} from "@/registry/component-presets/tabs-presets"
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

export function transformTabsCode(
	sourceCode: string,
	config?: Partial<TabsConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"tabs.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const listCall = getVariantCall(source, "tabsListStyles")
	const triggerCall = getVariantCall(source, "tabsTriggerStyles")
	const { variant, radius, padding } = config

	if (variant) {
		setVariantDefaults(listCall, undefined, variant)
		setVariantDefaults(triggerCall, undefined, variant)

		const listFn = source.getFunction("TabsList")
		const params = listFn
			?.getParameters()[0]
			?.getNameNode()
			.asKind(SyntaxKind.ObjectBindingPattern)
		for (const element of params?.getElements() ?? []) {
			if (element.getName() === "variant") {
				element.setInitializer(JSON.stringify(variant))
			}
		}
	}

	if (radius) {
		const listRadius = TABS_RADIUS_PRESETS[radius]
		const triggerRadius = TABS_TRIGGER_RADIUS_PRESETS[radius]
		const ghostToken = radiusToken(listRadius)

		for (const lit of listCall?.getDescendantsOfKind(
			SyntaxKind.StringLiteral
		) ?? []) {
			const val = lit.getLiteralValue()
			if (val.includes("rounded-lg p-0.5")) {
				lit.setLiteralValue(setRadiusClass(val, listRadius))
			}
		}

		for (const lit of triggerCall?.getDescendantsOfKind(
			SyntaxKind.StringLiteral
		) ?? []) {
			const val = lit.getLiteralValue()
			if (val.includes("h-full") && val.includes("rounded-md")) {
				lit.setLiteralValue(setRadiusClass(val, triggerRadius))
			} else if (val.includes("data-[state=active]:rounded-")) {
				lit.setLiteralValue(
					val.replace(
						/data-\[state=active\]:rounded-(?:\[[^\]]+\]|[\w-]+)/,
						`data-[state=active]:rounded-${ghostToken}`
					)
				)
			}
		}
	}

	if (padding) {
		const px = TABS_PADDING_PRESETS[padding]
		const py = TABS_TRIGGER_PY_PRESETS[padding]

		for (const lit of triggerCall?.getDescendantsOfKind(
			SyntaxKind.StringLiteral
		) ?? []) {
			const val = lit.getLiteralValue()
			if (val.includes("px-2.5") && val.includes("py-1.5")) {
				lit.setLiteralValue(
					val
						.replace(
							/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
							` px-[${px}px]`
						)
						.replace(
							/(?:^|\s)py-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
							` py-[${py}px]`
						)
						.trim()
				)
			} else if (
				val.includes("data-[orientation=horizontal]:py-") &&
				val.includes("data-[orientation=vertical]:px-")
			) {
				lit.setLiteralValue(
					val
						.replace(
							/data-\[orientation=horizontal\]:py-(?:\[[^\]]+\]|[\d.]+)/,
							`data-[orientation=horizontal]:py-[${py}px]`
						)
						.replace(
							/data-\[orientation=vertical\]:px-(?:\[[^\]]+\]|[\d.]+)/,
							`data-[orientation=vertical]:px-[${px}px]`
						)
				)
			} else if (
				val.includes("p-2") &&
				val.includes("data-[state=active]:rounded-")
			) {
				lit.setLiteralValue(
					val
						.replace(
							/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
							` px-[${px}px] py-[${py}px]`
						)
						.trim()
				)
			}
		}
	}

	return source.getText()
}
