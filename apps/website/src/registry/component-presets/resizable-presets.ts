import { z } from "zod"

export const RESIZABLE_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const RESIZABLE_HANDLE_RADIUS_PRESETS = {
	xs: 0,
	sm: 2,
	md: 4,
	lg: 6,
	xl: 999,
} as const

export const RESIZABLE_HANDLE_OPTIONS = [
	{ value: "false", label: "Hidden" },
	{ value: "true", label: "Visible" },
] as const

export const resizableConfigSchema = z.object({
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	withHandle: z.boolean().optional(),
})

export type ResizableConfig = z.infer<typeof resizableConfigSchema>
export type ResizableRadiusPreset = NonNullable<ResizableConfig["radius"]>

export const DEFAULT_RESIZABLE_CONFIG = {
	withHandle: false,
}
