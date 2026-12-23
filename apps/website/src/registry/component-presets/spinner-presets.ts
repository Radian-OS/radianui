import { z } from "zod"

export const SPINNER_SIZES = [
	{ value: 16, label: "16px" },
	{ value: 20, label: "20px" },
	{ value: 24, label: "24px" },
	{ value: 36, label: "36px" },
	{ value: 48, label: "48px" },
	{ value: 64, label: "64px" },
] as const

export const SPINNER_VARIANTS = [
	{ value: "default", label: "Default" },
	{ value: "simple", label: "Simple" },
	{ value: "activity", label: "Activity" },
	{ value: "wave", label: "Wave" },
] as const

export const spinnerConfigSchema = z.object({
	size: z.number().int().positive(),
	variant: z.enum(["default", "simple", "activity", "wave"]),
})

export type SpinnerConfig = z.infer<typeof spinnerConfigSchema>
export type SpinnerSize = SpinnerConfig["size"]
export type SpinnerVariant = SpinnerConfig["variant"]

export const DEFAULT_SPINNER_CONFIG: SpinnerConfig = {
	size: 36,
	variant: "default",
}
