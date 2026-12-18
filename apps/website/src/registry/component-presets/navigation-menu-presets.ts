import { z } from "zod"

export const NAVIGATION_MENU_PADDING_PRESETS = {
	xs: 8,
	sm: 12,
	md: 16,
	lg: 20,
	xl: 24,
} as const

export const NAVIGATION_MENU_TRIGGER_PY_PRESETS = {
	xs: 4,
	sm: 6,
	md: 8,
	lg: 10,
	xl: 12,
} as const

export const NAVIGATION_MENU_CONTENT_PADDING_PRESETS = {
	xs: 4,
	sm: 6,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const NAVIGATION_MENU_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 6,
	lg: 10,
	xl: 16,
} as const

export const NAVIGATION_MENU_ITEM_RADIUS_PRESETS = {
	xs: 0,
	sm: 2,
	md: 4,
	lg: 8,
	xl: 12,
} as const

export const navigationMenuConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type NavigationMenuConfig = z.infer<typeof navigationMenuConfigSchema>
export type NavigationMenuPaddingPreset = NonNullable<
	NavigationMenuConfig["padding"]
>
export type NavigationMenuRadiusPreset = NonNullable<
	NavigationMenuConfig["radius"]
>

export const DEFAULT_NAVIGATION_MENU_CONFIG: NavigationMenuConfig = {}
