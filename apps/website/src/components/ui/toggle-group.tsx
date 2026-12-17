"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import {
	TOGGLE_PADDING_PRESETS,
	TOGGLE_RADIUS_PRESETS,
	type ToggleSize,
} from "@/registry/component-presets/toggle-presets"
import {
	ToggleGroup as RealToggleGroup,
	ToggleGroupItem as RealToggleGroupItem,
	type ToggleGroupItemProps,
	type ToggleGroupProps,
} from "@/registry/ui/toggle-group"

export type { ToggleGroupItemProps, ToggleGroupProps }

type ToggleGroupThemerContextValue = {
	size: ToggleSize
	spacing: number
	orientation: "horizontal" | "vertical"
}

const ToggleGroupThemerContext =
	React.createContext<ToggleGroupThemerContextValue>({
		size: "md",
		spacing: 0,
		orientation: "horizontal",
	})

const getRadiusToken = (radius?: number) => {
	if (radius === undefined) return undefined
	if (radius >= 999) return "full"
	if (radius === 0) return "none"
	return `[${radius}px]`
}

const getPaddingClass = (padding?: number) => {
	if (padding === undefined) return undefined
	return `px-[${padding}px]`
}

export function ToggleGroup({
	size,
	variant,
	spacing = 0,
	orientation = "horizontal",
	className,
	children,
	...props
}: ToggleGroupProps) {
	const config = useThemerStore((state) => state.params.components.ToggleGroup)
	const effectiveSize = size ?? config?.size ?? "md"
	const effectiveVariant = variant ?? config?.variant ?? "outline"
	const radiusToken = config?.radius
		? getRadiusToken(TOGGLE_RADIUS_PRESETS[config.radius][effectiveSize])
		: undefined

	const ctxValue = React.useMemo(
		() => ({ size: effectiveSize, spacing, orientation }),
		[effectiveSize, spacing, orientation]
	)

	return (
		<ToggleGroupThemerContext.Provider value={ctxValue}>
			<RealToggleGroup
				{...props}
				size={effectiveSize}
				variant={effectiveVariant}
				spacing={spacing}
				orientation={orientation}
				className={cn(radiusToken && `rounded-${radiusToken}`, className)}>
				{children}
			</RealToggleGroup>
		</ToggleGroupThemerContext.Provider>
	)
}

export function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps) {
	const { size, spacing, orientation } = React.useContext(
		ToggleGroupThemerContext
	)
	const config = useThemerStore((state) => state.params.components.ToggleGroup)
	const radiusToken = config?.radius
		? getRadiusToken(TOGGLE_RADIUS_PRESETS[config.radius][size])
		: undefined
	const padding = config?.padding
		? TOGGLE_PADDING_PRESETS[config.padding][size]
		: undefined

	const radiusClass =
		radiusToken === undefined
			? undefined
			: spacing === 0
				? orientation === "vertical"
					? `first:rounded-t-${radiusToken} last:rounded-b-${radiusToken}`
					: `first:rounded-l-${radiusToken} last:rounded-r-${radiusToken}`
				: `rounded-${radiusToken}`

	return (
		<RealToggleGroupItem
			{...props}
			className={cn(radiusClass, getPaddingClass(padding), className)}
		/>
	)
}
