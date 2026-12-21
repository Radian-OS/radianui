import { z } from "zod"

export const HOVER_CARD_PADDING_PRESETS = {
	xs: 8,
	sm: 12,
	md: 16,
	lg: 20,
	xl: 24,
} as const

export const HOVER_CARD_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const hoverCardConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type HoverCardConfig = z.infer<typeof hoverCardConfigSchema>
export type HoverCardPaddingPreset = NonNullable<HoverCardConfig["padding"]>
export type HoverCardRadiusPreset = NonNullable<HoverCardConfig["radius"]>

export const DEFAULT_HOVER_CARD_CONFIG: HoverCardConfig = {}
