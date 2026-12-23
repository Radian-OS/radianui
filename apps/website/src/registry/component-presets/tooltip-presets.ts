import { z } from "zod"

export const TOOLTIP_THEMES = [
	{ value: "default", label: "Dark" },
	{ value: "light", label: "Light" },
] as const

export type TooltipTheme = (typeof TOOLTIP_THEMES)[number]["value"]

export const TOOLTIP_PADDING_PRESETS = {
	xs: 4,
	sm: 6,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const TOOLTIP_PY_PRESETS = {
	xs: 4,
	sm: 4,
	md: 6,
	lg: 8,
	xl: 10,
} as const

export const TOOLTIP_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 6,
	lg: 10,
	xl: 999,
} as const

export const tooltipConfigSchema = z.object({
	theme: z.enum(["default", "light"]).optional(),
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type TooltipConfig = z.infer<typeof tooltipConfigSchema>
export type TooltipPaddingPreset = NonNullable<TooltipConfig["padding"]>
export type TooltipRadiusPreset = NonNullable<TooltipConfig["radius"]>

export const DEFAULT_TOOLTIP_CONFIG = {
	theme: "default" as TooltipTheme,
}
