import { z } from "zod"

export const COMMAND_PADDING_PRESETS = {
	xs: 4,
	sm: 6,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const COMMAND_ITEM_PY_PRESETS = {
	xs: 4,
	sm: 6,
	md: 6,
	lg: 8,
	xl: 10,
} as const

export const COMMAND_RADIUS_PRESETS = {
	xs: 0,
	sm: 4,
	md: 8,
	lg: 12,
	xl: 16,
} as const

export const COMMAND_ITEM_RADIUS_PRESETS = {
	xs: 0,
	sm: 2,
	md: 4,
	lg: 8,
	xl: 12,
} as const

export const commandConfigSchema = z.object({
	padding: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
	radius: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
})

export type CommandConfig = z.infer<typeof commandConfigSchema>
export type CommandPaddingPreset = NonNullable<CommandConfig["padding"]>
export type CommandRadiusPreset = NonNullable<CommandConfig["radius"]>

export const DEFAULT_COMMAND_CONFIG: CommandConfig = {}
