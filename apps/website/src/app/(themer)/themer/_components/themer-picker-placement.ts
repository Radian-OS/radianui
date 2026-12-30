import { createContext, useContext } from "react"

export const ThemerDrawerContext = createContext(false)

export type ThemerPickerPlacementOverride = {
	side: "top" | "right" | "bottom" | "left"
	align?: "start" | "center" | "end"
	sideOffset?: number
	collisionPadding?: number
	avoidCollisions?: boolean
}

export const ThemerPickerPlacementContext =
	createContext<ThemerPickerPlacementOverride | null>(null)

export function useThemerPickerPlacement(
	align: "start" | "end" = "start",
	sideOffset = 20
) {
	const inDrawer = useContext(ThemerDrawerContext)
	const override = useContext(ThemerPickerPlacementContext)

	if (override) {
		return {
			side: override.side,
			align: override.align ?? align,
			sideOffset: override.sideOffset ?? sideOffset,
			collisionPadding: override.collisionPadding ?? 12,
			...(override.avoidCollisions !== undefined
				? { avoidCollisions: override.avoidCollisions }
				: {}),
		} as const
	}

	return inDrawer
		? ({ side: "top", align, sideOffset: 8, collisionPadding: 12 } as const)
		: ({ side: "right", align, sideOffset } as const)
}
