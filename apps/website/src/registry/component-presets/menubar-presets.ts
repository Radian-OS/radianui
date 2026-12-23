import { z } from "zod"

export const MENUBAR_PADDING_PRESETS = {
	xs: 4,
	sm: 6,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const MENUBAR_CONTENT_PADDING_PRESETS = {
	xs: 4,
	sm: 4,
	md: 6,
	lg: 8,
	xl: 10,
} as const

export const MENUBAR_ITEM_PY_PRESETS = {
	xs: 4,
	sm: 4,
	md: 6,
	lg: 8,
	xl: 10,
} as const

export const MENUBAR_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const MENUBAR_ITEM_RADIUS_PRESETS = {
	xs: 0,
	sm: 2,
	md: 6,
	lg: 8,
	xl: 12,
} as const

export const menubarConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type MenubarConfig = z.infer<typeof menubarConfigSchema>
export type MenubarPaddingPreset = NonNullable<MenubarConfig["padding"]>
export type MenubarRadiusPreset = NonNullable<MenubarConfig["radius"]>

export const DEFAULT_MENUBAR_CONFIG: MenubarConfig = {}
