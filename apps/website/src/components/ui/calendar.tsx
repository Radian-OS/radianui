"use client"

import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import {
	type CalendarPaddingPreset,
	type CalendarRadiusPreset,
} from "@/registry/component-presets/calendar-presets"
import {
	Calendar as RealCalendar,
	type CalendarProps,
} from "@/registry/ui/calendar"

export type { CalendarProps }

// Static class maps so Tailwind's scanner generates every arbitrary utility.
const CALENDAR_RADIUS_CLASSES: Record<CalendarRadiusPreset, string> = {
	xs: "rounded-none [&_nav_button]:rounded-none [&_td_button]:rounded-none",
	sm: "rounded-[6px] [&_nav_button]:rounded-[4px] [&_td_button]:rounded-[4px]",
	md: "rounded-[12px] [&_nav_button]:rounded-[8px] [&_td_button]:rounded-[8px]",
	lg: "rounded-[16px] [&_nav_button]:rounded-[12px] [&_td_button]:rounded-[12px]",
	xl: "rounded-[20px] [&_nav_button]:rounded-full [&_td_button]:rounded-full",
}

const CALENDAR_PADDING_CLASSES: Record<CalendarPaddingPreset, string> = {
	xs: "p-[6px] [&_th]:size-7 [&_td]:size-7 [&_td_button]:size-7",
	sm: "p-[8px] [&_th]:size-8 [&_td]:size-8 [&_td_button]:size-8",
	md: "p-[12px] [&_th]:size-9 [&_td]:size-9 [&_td_button]:size-9",
	lg: "p-[16px] [&_th]:size-10 [&_td]:size-10 [&_td_button]:size-10",
	xl: "p-[20px] [&_th]:size-11 [&_td]:size-11 [&_td_button]:size-11",
}

export function Calendar({ className, ...props }: CalendarProps) {
	const config = useThemerStore((state) => state.params.components.Calendar)

	return (
		<RealCalendar
			{...props}
			className={cn(
				config?.radius && CALENDAR_RADIUS_CLASSES[config.radius],
				config?.padding && CALENDAR_PADDING_CLASSES[config.padding],
				className
			)}
		/>
	)
}
