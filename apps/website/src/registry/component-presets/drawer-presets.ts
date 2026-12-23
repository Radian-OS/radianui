import { z } from "zod"

export const DRAWER_PADDING_PRESETS = {
	xs: 12,
	sm: 16,
	md: 20,
	lg: 24,
	xl: 28,
} as const

export const DRAWER_RADIUS_PRESETS = {
	xs: 0,
	sm: 6,
	md: 12,
	lg: 16,
	xl: 24,
} as const

export const DRAWER_VARIANTS = [
	{ value: "default", label: "Default" },
	{ value: "rounded", label: "Rounded" },
	{ value: "float", label: "Float" },
] as const

export const DRAWER_BACKDROPS = [
	{ value: "overlay", label: "Overlay" },
	{ value: "blur", label: "Blur" },
	{ value: "transparent", label: "Transparent" },
] as const

export const DRAWER_DIRECTIONS = [
	{ value: "right", label: "Right" },
	{ value: "left", label: "Left" },
	{ value: "top", label: "Top" },
	{ value: "bottom", label: "Bottom" },
] as const

export const drawerConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	variant: z.enum(["default", "rounded", "float"]),
	backdrop: z.enum(["overlay", "blur", "transparent"]),
	direction: z.enum(["right", "left", "top", "bottom"]),
})

export type DrawerConfig = z.infer<typeof drawerConfigSchema>
export type DrawerVariant = DrawerConfig["variant"]
export type DrawerBackdrop = DrawerConfig["backdrop"]
export type DrawerDirection = DrawerConfig["direction"]
export type DrawerPaddingPreset = NonNullable<DrawerConfig["padding"]>
export type DrawerRadiusPreset = NonNullable<DrawerConfig["radius"]>

export const DEFAULT_DRAWER_CONFIG: DrawerConfig = {
	variant: "default",
	backdrop: "overlay",
	direction: "right",
}
