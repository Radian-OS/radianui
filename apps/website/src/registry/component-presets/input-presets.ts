import { z } from "zod"

export const INPUT_PADDING_PRESETS = {
	xs: {
		xs: 4,
		sm: 6,
		md: 6,
		lg: 8,
		xl: 8,
		"2xl": 10,
	},
	sm: {
		xs: 6,
		sm: 8,
		md: 8,
		lg: 10,
		xl: 10,
		"2xl": 12,
	},
	md: {
		xs: 8,
		sm: 8,
		md: 10,
		lg: 12,
		xl: 12,
		"2xl": 14,
	},
	lg: {
		xs: 10,
		sm: 12,
		md: 14,
		lg: 16,
		xl: 16,
		"2xl": 18,
	},
	xl: {
		xs: 12,
		sm: 14,
		md: 16,
		lg: 18,
		xl: 20,
		"2xl": 22,
	},
} as const

export const INPUT_RADIUS_PRESETS = {
	xs: {
		xs: 0,
		sm: 0,
		md: 0,
		lg: 0,
		xl: 0,
		"2xl": 0,
	},
	sm: {
		xs: 2,
		sm: 2,
		md: 4,
		lg: 4,
		xl: 4,
		"2xl": 4,
	},
	md: {
		xs: 6,
		sm: 6,
		md: 8,
		lg: 8,
		xl: 8,
		"2xl": 8,
	},
	lg: {
		xs: 8,
		sm: 8,
		md: 12,
		lg: 12,
		xl: 12,
		"2xl": 12,
	},
	xl: {
		xs: 999,
		sm: 999,
		md: 999,
		lg: 999,
		xl: 999,
		"2xl": 999,
	},
} as const

export const INPUT_SIZES = [
	{ value: "xs" },
	{ value: "sm" },
	{ value: "md" },
	{ value: "lg" },
	{ value: "xl" },
	{ value: "2xl" },
] as const

export const inputConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	size: z.enum(["xs", "sm", "md", "lg", "xl", "2xl"]),
})

export type InputConfig = z.infer<typeof inputConfigSchema>
export type InputSize = InputConfig["size"]
export type InputPaddingPreset = NonNullable<InputConfig["padding"]>
export type InputRadiusPreset = NonNullable<InputConfig["radius"]>

export const DEFAULT_INPUT_CONFIG: InputConfig = {
	size: "md",
}
