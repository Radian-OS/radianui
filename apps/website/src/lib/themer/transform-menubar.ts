import {
	MENUBAR_CONTENT_PADDING_PRESETS,
	MENUBAR_ITEM_PY_PRESETS,
	MENUBAR_ITEM_RADIUS_PRESETS,
	MENUBAR_PADDING_PRESETS,
	MENUBAR_RADIUS_PRESETS,
	type MenubarConfig,
} from "@/registry/component-presets/menubar-presets"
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

export function transformMenubarCode(
	sourceCode: string,
	config?: Partial<MenubarConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"menubar.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { radius, padding } = config

	const containerFns = ["Menubar", "MenubarContent", "MenubarSubContent"]
	const itemFns = [
		"MenubarTrigger",
		"MenubarItem",
		"MenubarSubTrigger",
		"MenubarCheckboxItem",
		"MenubarRadioItem",
	]

	if (radius) {
		const containerRadius = MENUBAR_RADIUS_PRESETS[radius]
		const itemRadius = MENUBAR_ITEM_RADIUS_PRESETS[radius]

		for (const fn of containerFns) {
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
		const contentPx = MENUBAR_CONTENT_PADDING_PRESETS[padding]
		const itemPx = MENUBAR_PADDING_PRESETS[padding]
		const itemPy = MENUBAR_ITEM_PY_PRESETS[padding]

		for (const fn of ["MenubarContent", "MenubarSubContent"]) {
			const lit = getClassLiteral(source, fn)
			if (lit) {
				lit.setLiteralValue(
					lit
						.getLiteralValue()
						.replace(
							/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
							` p-[${contentPx}px]`
						)
						.trim()
				)
			}
		}

		for (const fn of itemFns) {
			const lit = getClassLiteral(source, fn)
			if (!lit) continue
			let value = lit.getLiteralValue()
			if (
				fn === "MenubarTrigger" ||
				fn === "MenubarItem" ||
				fn === "MenubarSubTrigger"
			) {
				value = value.replace(
					/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
					` px-[${itemPx}px]`
				)
			}
			if (fn !== "MenubarTrigger") {
				value = value.replace(
					/(?:^|\s)py-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
					` py-[${itemPy}px]`
				)
			}
			lit.setLiteralValue(value.trim())
		}
	}

	return source.getText()
}
