import { z } from "zod"

export const CARD_PADDING_PRESETS = {
	xs: 12,
	sm: 16,
	md: 24,
	lg: 28,
	xl: 32,
} as const

export const CARD_RADIUS_PRESETS = {
	xs: 0,
	sm: 6,
	md: 12,
	lg: 16,
	xl: 24,
} as const

export const cardConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type CardConfig = z.infer<typeof cardConfigSchema>
export type CardPaddingPreset = NonNullable<CardConfig["padding"]>
export type CardRadiusPreset = NonNullable<CardConfig["radius"]>

export const DEFAULT_CARD_CONFIG: CardConfig = {}
