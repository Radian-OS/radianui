import { z } from "zod"

export const ALERT_PADDING_PRESETS = {
	xs: 6,
	sm: 8,
	md: 10,
	lg: 14,
	xl: 18,
} as const

export const ALERT_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const ALERT_VARIANTS = [
	{ value: "soft", label: "Soft" },
	{ value: "strong", label: "Strong" },
	{ value: "soft-outline", label: "Soft outline" },
	{ value: "outline", label: "Outline" },
] as const

export const alertConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	variant: z.enum(["soft", "strong", "soft-outline", "outline"]),
})

export type AlertConfig = z.infer<typeof alertConfigSchema>
export type AlertVariant = AlertConfig["variant"]
export type AlertPaddingPreset = NonNullable<AlertConfig["padding"]>
export type AlertRadiusPreset = NonNullable<AlertConfig["radius"]>

export const DEFAULT_ALERT_CONFIG: AlertConfig = {
	variant: "soft",
}
