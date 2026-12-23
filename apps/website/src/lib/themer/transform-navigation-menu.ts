import {
	NAVIGATION_MENU_CONTENT_PADDING_PRESETS,
	NAVIGATION_MENU_ITEM_RADIUS_PRESETS,
	NAVIGATION_MENU_PADDING_PRESETS,
	NAVIGATION_MENU_RADIUS_PRESETS,
	NAVIGATION_MENU_TRIGGER_PY_PRESETS,
	type NavigationMenuConfig,
} from "@/registry/component-presets/navigation-menu-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { setRadiusClass } from "./transform-variants"

function getCvaBaseLiteral(
	source: ReturnType<Project["createSourceFile"]>,
	varName: string
) {
	return source
		.getVariableDeclaration(varName)
		?.getInitializerIfKind(SyntaxKind.CallExpression)
		?.getArguments()[0]
		?.asKind(SyntaxKind.StringLiteral)
}

function getCnClassLiteral(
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

export function transformNavigationMenuCode(
	sourceCode: string,
	config?: Partial<NavigationMenuConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"navigation-menu.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { radius, padding } = config

	const triggerLit = getCvaBaseLiteral(source, "navigationMenuTriggerStyle")
	const contentLit = getCvaBaseLiteral(source, "navigationMenuContentAlign")
	const viewportLit = getCnClassLiteral(source, "NavigationMenuViewport")
	const linkLit = getCnClassLiteral(source, "NavigationMenuLink")

	if (radius) {
		const containerRadius = NAVIGATION_MENU_RADIUS_PRESETS[radius]
		const itemRadius = NAVIGATION_MENU_ITEM_RADIUS_PRESETS[radius]

		if (triggerLit) {
			triggerLit.setLiteralValue(
				setRadiusClass(triggerLit.getLiteralValue(), containerRadius)
			)
		}

		if (viewportLit) {
			viewportLit.setLiteralValue(
				setRadiusClass(viewportLit.getLiteralValue(), containerRadius)
			)
		}

		if (contentLit) {
			contentLit.setLiteralValue(
				contentLit
					.getLiteralValue()
					.replace(
						/group-data-\[viewport=false\]\/navigation-menu:rounded-(?:\[[^\]]+\]|[^\s]+)/,
						`group-data-[viewport=false]/navigation-menu:rounded-[${containerRadius}px]`
					)
			)
		}

		if (linkLit) {
			linkLit.setLiteralValue(
				setRadiusClass(linkLit.getLiteralValue(), itemRadius)
			)
		}
	}

	if (padding) {
		const triggerPx = NAVIGATION_MENU_PADDING_PRESETS[padding]
		const triggerPy = NAVIGATION_MENU_TRIGGER_PY_PRESETS[padding]
		const contentPadding = NAVIGATION_MENU_CONTENT_PADDING_PRESETS[padding]

		if (triggerLit) {
			const updated = triggerLit
				.getLiteralValue()
				.replace(
					/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
					` px-[${triggerPx}px]`
				)
				.replace(
					/(?:^|\s)py-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
					` py-[${triggerPy}px]`
				)
				.trim()
			triggerLit.setLiteralValue(updated)
		}

		if (contentLit) {
			const updated = contentLit
				.getLiteralValue()
				.replace(
					/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?:\s+pr-(?:\[[^\]]+\]|[\d.]+))?(?=\s|$)/,
					` p-[${contentPadding}px]`
				)
				.trim()
			contentLit.setLiteralValue(updated)
		}

		if (linkLit) {
			const updated = linkLit
				.getLiteralValue()
				.replace(
					/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
					` p-[${contentPadding}px]`
				)
				.trim()
			linkLit.setLiteralValue(updated)
		}
	}

	return source.getText()
}
