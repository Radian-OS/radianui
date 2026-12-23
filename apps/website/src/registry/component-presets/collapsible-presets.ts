import { z } from "zod"

export const COLLAPSIBLE_PADDING_PRESETS = {
	xs: 4,
	sm: 8,
	md: 12,
	lg: 16,
	xl: 20,
} as const

export const COLLAPSIBLE_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const collapsibleConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type CollapsibleConfig = z.infer<typeof collapsibleConfigSchema>
export type CollapsiblePaddingPreset = NonNullable<CollapsibleConfig["padding"]>
export type CollapsibleRadiusPreset = NonNullable<CollapsibleConfig["radius"]>

export const DEFAULT_COLLAPSIBLE_CONFIG: CollapsibleConfig = {}
