import { z } from "zod"

export const OTP_FIELD_RADIUS_PRESETS = {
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

export const OTP_FIELD_SIZES = [
	{ value: "xs" },
	{ value: "sm" },
	{ value: "md" },
	{ value: "lg" },
	{ value: "xl" },
	{ value: "2xl" },
] as const

export const otpFieldConfigSchema = z.object({
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	size: z.enum(["xs", "sm", "md", "lg", "xl", "2xl"]),
})

export type OTPFieldConfig = z.infer<typeof otpFieldConfigSchema>
export type OTPFieldSize = OTPFieldConfig["size"]
export type OTPFieldRadiusPreset = NonNullable<OTPFieldConfig["radius"]>

export const DEFAULT_OTP_FIELD_CONFIG: OTPFieldConfig = {
	size: "lg",
}
