import { z } from "zod"

export const CONTEXT_MENU_PADDING_PRESETS = {
	xs: 4,
	sm: 6,
	md: 8,
	lg: 10,
	xl: 12,
} as const

export const CONTEXT_MENU_ITEM_PX_PRESETS = {
	xs: 4,
	sm: 6,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const CONTEXT_MENU_ITEM_PY_PRESETS = {
	xs: 4,
	sm: 6,
	md: 6,
	lg: 8,
	xl: 10,
} as const

export const CONTEXT_MENU_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const CONTEXT_MENU_ITEM_RADIUS_PRESETS = {
	xs: 0,
	sm: 2,
	md: 4,
	lg: 8,
	xl: 12,
} as const

export const contextMenuConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type ContextMenuConfig = z.infer<typeof contextMenuConfigSchema>
export type ContextMenuPaddingPreset = NonNullable<ContextMenuConfig["padding"]>
export type ContextMenuRadiusPreset = NonNullable<ContextMenuConfig["radius"]>

export const DEFAULT_CONTEXT_MENU_CONFIG: ContextMenuConfig = {}
