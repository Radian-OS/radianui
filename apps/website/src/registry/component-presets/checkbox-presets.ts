import { z } from "zod"

export const CHECKBOX_RADIUS_PRESETS = {
	xs: { sm: 0, md: 0, lg: 0 },
	sm: { sm: 2, md: 2, lg: 4 },
	md: { sm: 4, md: 6, lg: 6 },
	lg: { sm: 6, md: 8, lg: 10 },
	xl: { sm: 999, md: 999, lg: 999 },
} as const

export const CHECKBOX_SIZES = [
	{ value: "sm" },
	{ value: "md" },
	{ value: "lg" },
] as const

export const checkboxConfigSchema = z.object({
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	size: z.enum(["sm", "md", "lg"]),
})

export type CheckboxConfig = z.infer<typeof checkboxConfigSchema>
export type CheckboxSize = CheckboxConfig["size"]
export type CheckboxRadiusPreset = NonNullable<CheckboxConfig["radius"]>

export const DEFAULT_CHECKBOX_CONFIG: CheckboxConfig = {
	size: "sm",
}
