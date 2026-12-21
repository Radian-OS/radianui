import {
	CONTEXT_MENU_ITEM_PX_PRESETS,
	CONTEXT_MENU_ITEM_PY_PRESETS,
	CONTEXT_MENU_ITEM_RADIUS_PRESETS,
	CONTEXT_MENU_PADDING_PRESETS,
	CONTEXT_MENU_RADIUS_PRESETS,
	type ContextMenuConfig,
} from "@/registry/component-presets/context-menu-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { setRadiusClass } from "./transform-variants"

function getClassLiteral(
	source: ReturnType<Project["createSourceFile"]>,
	fnName: string
) {
	return source
		.getFunction(fnName)
		?.getDescendantsOfKind(SyntaxKind.CallExpression)
		.find((call) => call.getExpression().getText() === "cn")
		?.getArguments()[0]
		?.asKind(SyntaxKind.StringLiteral)
}

export function transformContextMenuCode(
	sourceCode: string,
	config?: Partial<ContextMenuConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"context-menu.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { radius, padding } = config

	const contentFns = ["ContextMenuContent", "ContextMenuSubContent"]
	const itemFns = [
		"ContextMenuItem",
		"ContextMenuSubTrigger",
		"ContextMenuCheckboxItem",
		"ContextMenuRadioItem",
	]

	if (radius) {
		const containerRadius = CONTEXT_MENU_RADIUS_PRESETS[radius]
		const itemRadius = CONTEXT_MENU_ITEM_RADIUS_PRESETS[radius]

		for (const fn of contentFns) {
			const lit = getClassLiteral(source, fn)
			if (lit) {
				lit.setLiteralValue(
					setRadiusClass(lit.getLiteralValue(), containerRadius)
				)
			}
		}

		for (const fn of itemFns) {
			const lit = getClassLiteral(source, fn)
			if (lit) {
				lit.setLiteralValue(setRadiusClass(lit.getLiteralValue(), itemRadius))
			}
		}
	}

	if (padding) {
		const containerPx = CONTEXT_MENU_PADDING_PRESETS[padding]
		const itemPx = CONTEXT_MENU_ITEM_PX_PRESETS[padding]
		const itemPy = CONTEXT_MENU_ITEM_PY_PRESETS[padding]

		for (const fn of contentFns) {
			const lit = getClassLiteral(source, fn)
			if (lit) {
				lit.setLiteralValue(
					lit
						.getLiteralValue()
						.replace(
							/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
							` p-[${containerPx}px]`
						)
						.trim()
				)
			}
		}

		for (const fn of itemFns) {
			const lit = getClassLiteral(source, fn)
			if (lit) {
				let value = lit
					.getLiteralValue()
					.replace(
						/(?:^|\s)py-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
						` py-[${itemPy}px]`
					)
				if (fn === "ContextMenuItem" || fn === "ContextMenuSubTrigger") {
					value = value.replace(
						/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
						` px-[${itemPx}px]`
					)
				}
				lit.setLiteralValue(value.trim())
			}
		}
	}

	return source.getText()
}
