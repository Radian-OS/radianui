import { z } from "zod"

export const CALENDAR_PADDING_PRESETS = {
	xs: 6,
	sm: 8,
	md: 12,
	lg: 16,
	xl: 20,
} as const

export const CALENDAR_CELL_SIZE_PRESETS = {
	xs: "size-7",
	sm: "size-8",
	md: "size-9",
	lg: "size-10",
	xl: "size-11",
} as const

export const CALENDAR_RADIUS_PRESETS = {
	xs: 0,
	sm: 6,
	md: 12,
	lg: 16,
	xl: 20,
} as const

export const CALENDAR_CELL_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 999,
} as const

export const calendarConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type CalendarConfig = z.infer<typeof calendarConfigSchema>
export type CalendarPaddingPreset = NonNullable<CalendarConfig["padding"]>
export type CalendarRadiusPreset = NonNullable<CalendarConfig["radius"]>

export const DEFAULT_CALENDAR_CONFIG: CalendarConfig = {}
