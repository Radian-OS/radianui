import { z } from "zod"

export const ALERT_DIALOG_PADDING_PRESETS = {
	xs: 12,
	sm: 16,
	md: 20,
	lg: 24,
	xl: 28,
} as const

export const ALERT_DIALOG_FOOTER_PADDING_PRESETS = {
	xs: 8,
	sm: 12,
	md: 16,
	lg: 20,
	xl: 24,
} as const

export const ALERT_DIALOG_RADIUS_PRESETS = {
	xs: 0,
	sm: 6,
	md: 12,
	lg: 16,
	xl: 24,
} as const

export const ALERT_DIALOG_BACKDROPS = [
	{ value: "overlay", label: "Overlay" },
	{ value: "blur", label: "Blur" },
	{ value: "transparent", label: "Transparent" },
] as const

export const alertDialogConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	backdrop: z.enum(["overlay", "blur", "transparent"]),
})

export type AlertDialogConfig = z.infer<typeof alertDialogConfigSchema>
export type AlertDialogBackdrop = AlertDialogConfig["backdrop"]
export type AlertDialogPaddingPreset = NonNullable<AlertDialogConfig["padding"]>
export type AlertDialogRadiusPreset = NonNullable<AlertDialogConfig["radius"]>

export const DEFAULT_ALERT_DIALOG_CONFIG: AlertDialogConfig = {
	backdrop: "overlay",
}
