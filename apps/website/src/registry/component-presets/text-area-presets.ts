import { z } from "zod"

export const TEXT_AREA_PADDING_PRESETS = {
	xs: 6,
	sm: 8,
	md: 10,
	lg: 14,
	xl: 18,
} as const

export const TEXT_AREA_PY_PRESETS = {
	xs: 4,
	sm: 6,
	md: 8,
	lg: 10,
	xl: 14,
} as const

export const TEXT_AREA_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 6,
	lg: 10,
	xl: 16,
} as const

export const textAreaConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type TextAreaConfig = z.infer<typeof textAreaConfigSchema>
export type TextAreaPaddingPreset = NonNullable<TextAreaConfig["padding"]>
export type TextAreaRadiusPreset = NonNullable<TextAreaConfig["radius"]>

export const DEFAULT_TEXT_AREA_CONFIG: TextAreaConfig = {}
