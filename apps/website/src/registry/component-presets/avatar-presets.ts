import { z } from "zod"

export const AVATAR_RADIUS_PRESETS = {
	xs: {
		"3xs": 0,
		"2xs": 0,
		xs: 0,
		sm: 0,
		md: 0,
		lg: 0,
		xl: 0,
		"2xl": 0,
		"3xl": 0,
	},
	sm: {
		"3xs": 2,
		"2xs": 2,
		xs: 4,
		sm: 4,
		md: 4,
		lg: 4,
		xl: 6,
		"2xl": 8,
		"3xl": 10,
	},
	md: {
		"3xs": 4,
		"2xs": 6,
		xs: 8,
		sm: 8,
		md: 8,
		lg: 8,
		xl: 8,
		"2xl": 12,
		"3xl": 16,
	},
	lg: {
		"3xs": 6,
		"2xs": 8,
		xs: 10,
		sm: 12,
		md: 12,
		lg: 14,
		xl: 16,
		"2xl": 20,
		"3xl": 24,
	},
	xl: {
		"3xs": 999,
		"2xs": 999,
		xs: 999,
		sm: 999,
		md: 999,
		lg: 999,
		xl: 999,
		"2xl": 999,
		"3xl": 999,
	},
} as const

export const AVATAR_SIZES = [
	{ value: "3xs" },
	{ value: "2xs" },
	{ value: "xs" },
	{ value: "sm" },
	{ value: "md" },
	{ value: "lg" },
	{ value: "xl" },
	{ value: "2xl" },
	{ value: "3xl" },
] as const

export const AVATAR_ROUNDED_VARIANTS = [
	{ value: "circle", label: "Circle" },
	{ value: "square", label: "Square" },
] as const

export const avatarConfigSchema = z.object({
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	size: z.enum(["3xs", "2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"]),
	rounded: z.enum(["circle", "square"]),
})

export type AvatarConfig = z.infer<typeof avatarConfigSchema>
export type AvatarSize = AvatarConfig["size"]
export type AvatarRounded = AvatarConfig["rounded"]
export type AvatarRadiusPreset = NonNullable<AvatarConfig["radius"]>

export const DEFAULT_AVATAR_CONFIG: AvatarConfig = {
	size: "lg",
	rounded: "circle",
}
