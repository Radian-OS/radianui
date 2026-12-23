import { z } from "zod"

export const SLIDER_SIZES = [
	{ value: "sm", label: "Small" },
	{ value: "md", label: "Medium" },
	{ value: "lg", label: "Large" },
] as const

export type SliderSize = (typeof SLIDER_SIZES)[number]["value"]

export const SLIDER_SIZE_PRESETS = {
	sm: { track: 4, thumb: 12 },
	md: { track: 8, thumb: 16 },
	lg: { track: 12, thumb: 20 },
} as const

export const SLIDER_RADIUS_PRESETS = {
	xs: 0,
	sm: 2,
	md: 4,
	lg: 6,
	xl: 999,
} as const

export const sliderConfigSchema = z.object({
	size: z.enum(["sm", "md", "lg"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type SliderConfig = z.infer<typeof sliderConfigSchema>
export type SliderRadiusPreset = NonNullable<SliderConfig["radius"]>

export const DEFAULT_SLIDER_CONFIG = {
	size: "md" as SliderSize,
}
