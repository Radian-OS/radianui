import { z } from "zod"

export const BANNER_PADDING_PRESETS = {
	xs: 4,
	sm: 8,
	md: 10,
	lg: 14,
	xl: 18,
} as const

export const BANNER_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const BANNER_VARIANTS = [
	{ value: "soft", label: "Soft" },
	{ value: "strong", label: "Strong" },
	{ value: "outline", label: "Outline" },
] as const

export const bannerConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	variant: z.enum(["soft", "strong", "outline"]),
})

export type BannerConfig = z.infer<typeof bannerConfigSchema>
export type BannerVariant = BannerConfig["variant"]
export type BannerPaddingPreset = NonNullable<BannerConfig["padding"]>
export type BannerRadiusPreset = NonNullable<BannerConfig["radius"]>

export const DEFAULT_BANNER_CONFIG: BannerConfig = {
	variant: "soft",
}
