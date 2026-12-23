import { z } from "zod"

export const RADIO_GROUP_SIZES = [
	{ value: "sm" },
	{ value: "md" },
	{ value: "lg" },
] as const

export const radioGroupConfigSchema = z.object({
	size: z.enum(["sm", "md", "lg"]),
})

export type RadioGroupConfig = z.infer<typeof radioGroupConfigSchema>
export type RadioGroupSize = RadioGroupConfig["size"]

export const DEFAULT_RADIO_GROUP_CONFIG: RadioGroupConfig = {
	size: "sm",
}
