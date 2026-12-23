import { z } from "zod"

export const ASPECT_RATIO_PRESETS = [
	{ value: "16/9", label: "16:9", numeric: 16 / 9, expr: "16 / 9" },
	{ value: "4/3", label: "4:3", numeric: 4 / 3, expr: "4 / 3" },
	{ value: "1/1", label: "1:1", numeric: 1, expr: "1" },
	{ value: "3/2", label: "3:2", numeric: 3 / 2, expr: "3 / 2" },
	{ value: "21/9", label: "21:9", numeric: 21 / 9, expr: "21 / 9" },
] as const

export type AspectRatioValue = (typeof ASPECT_RATIO_PRESETS)[number]["value"]

export const ASPECT_RATIO_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 20,
} as const

export const aspectRatioConfigSchema = z.object({
	ratio: z.enum(["16/9", "4/3", "1/1", "3/2", "21/9"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type AspectRatioConfig = z.infer<typeof aspectRatioConfigSchema>
export type AspectRatioRadiusPreset = NonNullable<AspectRatioConfig["radius"]>

export const DEFAULT_ASPECT_RATIO_CONFIG = {
	ratio: "16/9" as AspectRatioValue,
}
