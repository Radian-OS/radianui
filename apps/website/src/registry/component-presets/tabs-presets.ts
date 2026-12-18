import { z } from "zod"

export const TABS_VARIANTS = [
	{ value: "default", label: "Default" },
	{ value: "open", label: "Open" },
	{ value: "ghost", label: "Ghost" },
] as const

export type TabsPresetVariant = (typeof TABS_VARIANTS)[number]["value"]

export const TABS_PADDING_PRESETS = {
	xs: 6,
	sm: 8,
	md: 10,
	lg: 14,
	xl: 18,
} as const

export const TABS_TRIGGER_PY_PRESETS = {
	xs: 4,
	sm: 4,
	md: 6,
	lg: 8,
	xl: 10,
} as const

export const TABS_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 999,
} as const

export const TABS_TRIGGER_RADIUS_PRESETS = {
	xs: 0,
	sm: 2,
	md: 6,
	lg: 10,
	xl: 999,
} as const

export const tabsConfigSchema = z.object({
	variant: z.enum(["default", "open", "ghost"]).optional(),
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type TabsConfig = z.infer<typeof tabsConfigSchema>
export type TabsPaddingPreset = NonNullable<TabsConfig["padding"]>
export type TabsRadiusPreset = NonNullable<TabsConfig["radius"]>

export const DEFAULT_TABS_CONFIG = {
	variant: "default" as TabsPresetVariant,
}
