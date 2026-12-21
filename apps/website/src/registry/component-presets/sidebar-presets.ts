import { z } from "zod"

export const SIDEBAR_BUTTON_VARIANTS = [
	{ value: "neutral", label: "Neutral" },
	{ value: "soft", label: "Soft" },
	{ value: "strong", label: "Strong" },
] as const

export type SidebarButtonVariant =
	(typeof SIDEBAR_BUTTON_VARIANTS)[number]["value"]

export const SIDEBAR_THEMES = [
	{ value: "default", label: "Default" },
	{ value: "gray", label: "Gray" },
	{ value: "gray-body", label: "Gray Body" },
	{ value: "inverse", label: "Inverse" },
] as const

export type SidebarTheme = (typeof SIDEBAR_THEMES)[number]["value"]

export const SIDEBAR_PADDING_PRESETS = {
	xs: 4,
	sm: 6,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const SIDEBAR_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 6,
	lg: 10,
	xl: 999,
} as const

export const sidebarConfigSchema = z.object({
	variant: z.enum(["neutral", "soft", "strong"]).optional(),
	theme: z.enum(["default", "gray", "gray-body", "inverse"]).optional(),
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type SidebarConfig = z.infer<typeof sidebarConfigSchema>
export type SidebarPaddingPreset = NonNullable<SidebarConfig["padding"]>
export type SidebarRadiusPreset = NonNullable<SidebarConfig["radius"]>

export const DEFAULT_SIDEBAR_CONFIG = {
	variant: "neutral" as SidebarButtonVariant,
	theme: "default" as SidebarTheme,
}
