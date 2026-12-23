import { z } from "zod"

export const SWITCH_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 6,
	lg: 8,
	xl: 999,
} as const

export const SWITCH_THUMB_RADIUS_PRESETS = {
	xs: 0,
	sm: 2,
	md: 4,
	lg: 6,
	xl: 999,
} as const

export const SWITCH_SIZES = [
	{ value: "sm" },
	{ value: "md" },
	{ value: "lg" },
] as const

export const SWITCH_SHAPES = [
	{ value: "pill", label: "Pill" },
	{ value: "square", label: "Square" },
] as const

export const switchConfigSchema = z.object({
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	size: z.enum(["sm", "md", "lg"]),
	shape: z.enum(["pill", "square"]),
})

export type SwitchConfig = z.infer<typeof switchConfigSchema>
export type SwitchSize = SwitchConfig["size"]
export type SwitchShape = SwitchConfig["shape"]
export type SwitchRadiusPreset = NonNullable<SwitchConfig["radius"]>

export const DEFAULT_SWITCH_CONFIG: SwitchConfig = {
	size: "md",
	shape: "pill",
}
