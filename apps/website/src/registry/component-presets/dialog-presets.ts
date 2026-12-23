import { z } from "zod"

export const DIALOG_PADDING_PRESETS = {
	xs: 12,
	sm: 16,
	md: 20,
	lg: 24,
	xl: 28,
} as const

export const DIALOG_RADIUS_PRESETS = {
	xs: 0,
	sm: 8,
	md: 16,
	lg: 20,
	xl: 24,
} as const

export const DIALOG_BACKDROPS = [
	{ value: "blackOverlay", label: "Black overlay" },
	{ value: "whiteOverlay", label: "White overlay" },
	{ value: "blur", label: "Blur" },
	{ value: "transparent", label: "Transparent" },
] as const

export const DIALOG_CLOSE_BUTTONS = [
	{ value: "hidden", label: "Hidden" },
	{ value: "visible", label: "Visible" },
	{ value: "hover", label: "On hover" },
] as const

export const dialogConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	backdrop: z.enum(["blackOverlay", "whiteOverlay", "blur", "transparent"]),
	closeButton: z.enum(["hidden", "visible", "hover"]),
})

export type DialogConfig = z.infer<typeof dialogConfigSchema>
export type DialogBackdrop = DialogConfig["backdrop"]
export type DialogCloseButton = DialogConfig["closeButton"]
export type DialogPaddingPreset = NonNullable<DialogConfig["padding"]>
export type DialogRadiusPreset = NonNullable<DialogConfig["radius"]>

export const DEFAULT_DIALOG_CONFIG: DialogConfig = {
	backdrop: "blackOverlay",
	closeButton: "hidden",
}
