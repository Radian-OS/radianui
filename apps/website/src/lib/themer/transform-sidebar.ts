import {
	SIDEBAR_PADDING_PRESETS,
	SIDEBAR_RADIUS_PRESETS,
	type SidebarConfig,
} from "@/registry/component-presets/sidebar-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import {
	getVariantCall,
	setRadiusClass,
	setVariantDefaults,
} from "./transform-variants"

function setFunctionDefaultParam(
	source: ReturnType<Project["createSourceFile"]>,
	fnName: string,
	paramName: string,
	value?: string
) {
	if (!value) return
	const params = source
		.getFunction(fnName)
		?.getParameters()[0]
		?.getNameNode()
		.asKind(SyntaxKind.ObjectBindingPattern)
	for (const element of params?.getElements() ?? []) {
		if (element.getName() === paramName) {
			element.setInitializer(JSON.stringify(value))
		}
	}
}

export function transformSidebarCode(
	sourceCode: string,
	config?: Partial<SidebarConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"sidebar.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const buttonCall = getVariantCall(source, "sidebarMenuButtonVariants")
	const { variant, theme, radius, padding } = config

	if (theme) {
		setFunctionDefaultParam(source, "Sidebar", "theme", theme)
	}

	if (variant) {
		setVariantDefaults(buttonCall, undefined, variant)
		setFunctionDefaultParam(source, "SidebarMenuButton", "variant", variant)
	}

	if (radius) {
		const r = SIDEBAR_RADIUS_PRESETS[radius]
		const baseLit = buttonCall
			?.getArguments()[0]
			?.asKind(SyntaxKind.StringLiteral)
		if (baseLit) {
			baseLit.setLiteralValue(setRadiusClass(baseLit.getLiteralValue(), r))
		}

		const neutralLit = buttonCall
			?.getArguments()[1]
			?.asKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("variants")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("variant")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression)
			?.getProperty("neutral")
			?.asKind(SyntaxKind.PropertyAssignment)
			?.getInitializerIfKind(SyntaxKind.StringLiteral)
		if (neutralLit) {
			neutralLit.setLiteralValue(
				setRadiusClass(neutralLit.getLiteralValue(), r)
			)
		}

		const subButtonLit = source
			.getFunction("SidebarMenuSubButton")
			?.getDescendantsOfKind(SyntaxKind.CallExpression)
			.find((call) => call.getExpression().getText() === "cn")
			?.getArguments()[0]
			?.asKind(SyntaxKind.StringLiteral)
		if (subButtonLit) {
			subButtonLit.setLiteralValue(
				setRadiusClass(subButtonLit.getLiteralValue(), r)
			)
		}
	}

	if (padding) {
		const px = SIDEBAR_PADDING_PRESETS[padding]
		const baseLit = buttonCall
			?.getArguments()[0]
			?.asKind(SyntaxKind.StringLiteral)
		if (baseLit) {
			baseLit.setLiteralValue(
				baseLit
					.getLiteralValue()
					.replace(
						/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
						` px-[${px}px] py-2`
					)
					.trim()
			)
		}

		const subButtonLit = source
			.getFunction("SidebarMenuSubButton")
			?.getDescendantsOfKind(SyntaxKind.CallExpression)
			.find((call) => call.getExpression().getText() === "cn")
			?.getArguments()[0]
			?.asKind(SyntaxKind.StringLiteral)
		if (subButtonLit) {
			subButtonLit.setLiteralValue(
				subButtonLit
					.getLiteralValue()
					.replace(/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` px-[${px}px]`)
					.trim()
			)
		}
	}

	return source.getText()
}
