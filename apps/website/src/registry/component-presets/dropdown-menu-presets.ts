import { z } from "zod"

export const DROPDOWN_MENU_PADDING_PRESETS = {
	xs: 4,
	sm: 6,
	md: 8,
	lg: 10,
	xl: 12,
} as const

export const DROPDOWN_MENU_ITEM_PX_PRESETS = {
	xs: 4,
	sm: 6,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const DROPDOWN_MENU_ITEM_PY_PRESETS = {
	xs: 4,
	sm: 6,
	md: 6,
	lg: 8,
	xl: 10,
} as const

export const DROPDOWN_MENU_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const DROPDOWN_MENU_ITEM_RADIUS_PRESETS = {
	xs: 0,
	sm: 2,
	md: 4,
	lg: 8,
	xl: 12,
} as const

export const DROPDOWN_MENU_INDICATOR_POSITIONS = [
	{ value: "right", label: "Right" },
	{ value: "left", label: "Left" },
] as const

export const dropdownMenuConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	indicatorPosition: z.enum(["left", "right"]),
})

export type DropdownMenuConfig = z.infer<typeof dropdownMenuConfigSchema>
export type DropdownMenuIndicatorPosition =
	DropdownMenuConfig["indicatorPosition"]
export type DropdownMenuPaddingPreset = NonNullable<
	DropdownMenuConfig["padding"]
>
export type DropdownMenuRadiusPreset = NonNullable<DropdownMenuConfig["radius"]>

export const DEFAULT_DROPDOWN_MENU_CONFIG: DropdownMenuConfig = {
	indicatorPosition: "right",
}
