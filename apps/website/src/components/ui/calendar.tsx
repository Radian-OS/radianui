"use client"

import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import {
	CALENDAR_CELL_RADIUS_PRESETS,
	CALENDAR_PADDING_PRESETS,
	CALENDAR_RADIUS_PRESETS,
} from "@/registry/component-presets/calendar-presets"
import {
	Calendar as RealCalendar,
	type CalendarProps,
} from "@/registry/ui/calendar"

export type { CalendarProps }

const getRadiusToken = (radius?: number) => {
	if (radius === undefined) return undefined
	if (radius >= 999) return "full"
	if (radius === 0) return "none"
	return `[${radius}px]`
}

export function Calendar({ className, ...props }: CalendarProps) {
	const config = useThemerStore((state) => state.params.components.Calendar)
	const containerToken = config?.radius
		? getRadiusToken(CALENDAR_RADIUS_PRESETS[config.radius])
		: undefined
	const cellToken = config?.radius
		? getRadiusToken(CALENDAR_CELL_RADIUS_PRESETS[config.radius])
		: undefined
	const padding = config?.padding
		? CALENDAR_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealCalendar
			{...props}
			className={cn(
				containerToken && `rounded-${containerToken}`,
				cellToken &&
					`[&_nav_button]:rounded-${cellToken} [&_td_button]:rounded-${cellToken}`,
				padding !== undefined && `p-[${padding}px]`,
				className
			)}
		/>
	)
}
