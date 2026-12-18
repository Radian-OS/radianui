import {
	COMMAND_ITEM_PY_PRESETS,
	COMMAND_ITEM_RADIUS_PRESETS,
	COMMAND_PADDING_PRESETS,
	COMMAND_RADIUS_PRESETS,
	type CommandConfig,
} from "@/registry/component-presets/command-presets"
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

export function transformCommandCode(
	sourceCode: string,
	config?: Partial<CommandConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"command.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { radius, padding } = config

	if (radius) {
		const rootLit = getClassLiteral(source, "Command")
		if (rootLit) {
			rootLit.setLiteralValue(
				setRadiusClass(
					rootLit.getLiteralValue(),
					COMMAND_RADIUS_PRESETS[radius]
				)
			)
		}

		const itemLit = getClassLiteral(source, "CommandItem")
		if (itemLit) {
			itemLit.setLiteralValue(
				setRadiusClass(
					itemLit.getLiteralValue(),
					COMMAND_ITEM_RADIUS_PRESETS[radius]
				)
			)
		}
	}

	if (padding) {
		const px = COMMAND_PADDING_PRESETS[padding]
		const py = COMMAND_ITEM_PY_PRESETS[padding]
		const itemLit = getClassLiteral(source, "CommandItem")
		if (itemLit) {
			itemLit.setLiteralValue(
				itemLit
					.getLiteralValue()
					.replace(/(?:^|\s)px-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` px-[${px}px]`)
					.replace(/(?:^|\s)py-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` py-[${py}px]`)
					.trim()
			)
		}
	}

	return source.getText()
}
