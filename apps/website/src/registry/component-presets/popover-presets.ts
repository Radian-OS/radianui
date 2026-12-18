import { z } from "zod"

export const POPOVER_PADDING_PRESETS = {
	xs: 8,
	sm: 12,
	md: 16,
	lg: 20,
	xl: 24,
} as const

export const POPOVER_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 6,
	lg: 12,
	xl: 16,
} as const

export const popoverConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type PopoverConfig = z.infer<typeof popoverConfigSchema>
export type PopoverPaddingPreset = NonNullable<PopoverConfig["padding"]>
export type PopoverRadiusPreset = NonNullable<PopoverConfig["radius"]>

export const DEFAULT_POPOVER_CONFIG: PopoverConfig = {}
