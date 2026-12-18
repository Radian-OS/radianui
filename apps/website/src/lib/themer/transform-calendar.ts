import {
	CALENDAR_CELL_RADIUS_PRESETS,
	CALENDAR_CELL_SIZE_PRESETS,
	CALENDAR_PADDING_PRESETS,
	CALENDAR_RADIUS_PRESETS,
	type CalendarConfig,
} from "@/registry/component-presets/calendar-presets"
import { Project, ScriptKind, SyntaxKind } from "ts-morph"
import { setRadiusClass } from "./transform-variants"

export function transformCalendarCode(
	sourceCode: string,
	config?: Partial<CalendarConfig>
): string {
	if (!config) return sourceCode

	const source = new Project({ useInMemoryFileSystem: true }).createSourceFile(
		"calendar.tsx",
		sourceCode,
		{ scriptKind: ScriptKind.TSX }
	)
	const { radius, padding } = config
	const calendarFn = source.getFunction("Calendar")

	if (radius) {
		const containerRadius = CALENDAR_RADIUS_PRESETS[radius]
		const cellRadius = CALENDAR_CELL_RADIUS_PRESETS[radius]

		for (const prop of calendarFn?.getDescendantsOfKind(
			SyntaxKind.PropertyAssignment
		) ?? []) {
			const name = prop.getName()
			if (
				name === "day_button" ||
				name === "button_previous" ||
				name === "button_next"
			) {
				const lit = prop.getInitializerIfKind(SyntaxKind.StringLiteral)
				if (lit) {
					lit.setLiteralValue(setRadiusClass(lit.getLiteralValue(), cellRadius))
				}
			}
		}

		const rootLit = calendarFn
			?.getDescendantsOfKind(SyntaxKind.StringLiteral)
			.find((lit) =>
				lit.getLiteralValue().includes("bg-elevation-level1 border-border")
			)
		if (rootLit) {
			rootLit.setLiteralValue(
				setRadiusClass(rootLit.getLiteralValue(), containerRadius)
			)
		}
	}

	if (padding) {
		const px = CALENDAR_PADDING_PRESETS[padding]
		const cellSize = CALENDAR_CELL_SIZE_PRESETS[padding]

		for (const prop of calendarFn?.getDescendantsOfKind(
			SyntaxKind.PropertyAssignment
		) ?? []) {
			const name = prop.getName()
			if (name === "weekday" || name === "day" || name === "day_button") {
				const lit = prop.getInitializerIfKind(SyntaxKind.StringLiteral)
				if (lit) {
					lit.setLiteralValue(
						lit
							.getLiteralValue()
							.replace(
								/(?:^|\s)size-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/,
								` ${cellSize}`
							)
							.trim()
					)
				}
			}
		}

		const rootLit = calendarFn
			?.getDescendantsOfKind(SyntaxKind.StringLiteral)
			.find((lit) =>
				lit.getLiteralValue().includes("bg-elevation-level1 border-border")
			)
		if (rootLit) {
			rootLit.setLiteralValue(
				rootLit
					.getLiteralValue()
					.replace(/(?:^|\s)p-(?:\[[^\]]+\]|[\d.]+)(?=\s|$)/, ` p-[${px}px]`)
					.trim()
			)
		}
	}

	return source.getText()
}
