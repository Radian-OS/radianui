"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
	ROUNDED_LR_CLASSES,
	ROUNDED_TB_CLASSES,
	getPxClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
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
	const radius = config?.radius
		? TOGGLE_RADIUS_PRESETS[config.radius][effectiveSize]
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
				className={cn(getRadiusClass(radius), className)}>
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
	const radius = config?.radius
		? TOGGLE_RADIUS_PRESETS[config.radius][size]
		: undefined
	const padding = config?.padding
		? TOGGLE_PADDING_PRESETS[config.padding][size]
		: undefined

	const radiusClass =
		radius === undefined
			? undefined
			: spacing === 0
				? orientation === "vertical"
					? ROUNDED_TB_CLASSES[radius]
					: ROUNDED_LR_CLASSES[radius]
				: getRadiusClass(radius)

	return (
		<RealToggleGroupItem
			{...props}
			className={cn(radiusClass, getPxClass(padding), className)}
		/>
	)
}
