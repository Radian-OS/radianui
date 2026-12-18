import { z } from "zod"

export const ACCORDION_PADDING_PRESETS = {
	xs: 6,
	sm: 8,
	md: 10,
	lg: 14,
	xl: 18,
} as const

export const ACCORDION_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const ACCORDION_VARIANTS = [
	{ value: "box", label: "Box" },
	{ value: "table", label: "Table" },
	{ value: "open", label: "Open" },
] as const

export const ACCORDION_INDICATORS = [
	{ value: "chevron", label: "Chevron" },
	{ value: "plus-minus", label: "Plus / Minus" },
] as const

export const accordionConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	variant: z.enum(["box", "table", "open"]),
	indicator: z.enum(["chevron", "plus-minus"]),
})

export type AccordionConfig = z.infer<typeof accordionConfigSchema>
export type AccordionVariant = AccordionConfig["variant"]
export type AccordionIndicator = AccordionConfig["indicator"]
export type AccordionPaddingPreset = NonNullable<AccordionConfig["padding"]>
export type AccordionRadiusPreset = NonNullable<AccordionConfig["radius"]>

export const DEFAULT_ACCORDION_CONFIG: AccordionConfig = {
	variant: "box",
	indicator: "chevron",
}
