import {
	DROPDOWN_MENU_ITEM_PX_PRESETS,
	DROPDOWN_MENU_ITEM_PY_PRESETS,
	DROPDOWN_MENU_ITEM_RADIUS_PRESETS,
	DROPDOWN_MENU_PADDING_PRESETS,
	DROPDOWN_MENU_RADIUS_PRESETS,
	type DropdownMenuConfig,
} from "@/registry/component-presets/dropdown-menu-presets"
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

export function transformDropdownMenuCode(
	sourceCode: string,
	config?: Partial<DropdownMenuConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"dropdown-menu.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { indicatorPosition, radius, padding } = config

	if (indicatorPosition) {
		const rootFn = source.getFunction("DropdownMenu")
		const params = rootFn
			?.getParameters()[0]
			?.getNameNode()
			.asKind(SyntaxKind.ObjectBindingPattern)
		for (const element of params?.getElements() ?? []) {
			if (element.getName() === "indicatorPosition") {
				element.setInitializer(JSON.stringify(indicatorPosition))
			}
		}
		for (const expr of rootFn?.getDescendantsOfKind(
			SyntaxKind.BinaryExpression
		) ?? []) {
			if (
				expr.getOperatorToken().getText() === "??" &&
				expr.getLeft().getText() === "indicatorPosition"
			) {
				expr
					.getRight()
					.asKind(SyntaxKind.StringLiteral)
					?.setLiteralValue(indicatorPosition)
			}
		}
	}

	const contentFns = ["DropdownMenuContent", "DropdownMenuSubContent"]
	const itemFns = [
		"DropdownMenuItem",
		"DropdownMenuSubTrigger",
		"DropdownMenuCheckboxItem",
		"DropdownMenuRadioItem",
	]

	if (radius) {
		const containerRadius = DROPDOWN_MENU_RADIUS_PRESETS[radius]
		const itemRadius = DROPDOWN_MENU_ITEM_RADIUS_PRESETS[radius]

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
		const containerPx = DROPDOWN_MENU_PADDING_PRESETS[padding]
		const itemPx = DROPDOWN_MENU_ITEM_PX_PRESETS[padding]
		const itemPy = DROPDOWN_MENU_ITEM_PY_PRESETS[padding]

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
				if (fn === "DropdownMenuItem" || fn === "DropdownMenuSubTrigger") {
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
