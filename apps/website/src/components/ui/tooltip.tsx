"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
	getPxClass,
	getPyClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	TOOLTIP_PADDING_PRESETS,
	TOOLTIP_PY_PRESETS,
	TOOLTIP_RADIUS_PRESETS,
} from "@/registry/component-presets/tooltip-presets"
import {
	Tooltip,
	TooltipContent as RealTooltipContent,
	TooltipTrigger,
} from "@/registry/ui/tooltip"

export { Tooltip, TooltipTrigger }

export function TooltipContent({
	theme,
	className,
	...props
}: React.ComponentProps<typeof RealTooltipContent>) {
	const config = useThemerStore((state) => state.params.components.Tooltip)
	const effectiveTheme = theme ?? config?.theme ?? "default"
	const radius = config?.radius
		? TOOLTIP_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? TOOLTIP_PADDING_PRESETS[config.padding]
		: undefined
	const py = config?.padding ? TOOLTIP_PY_PRESETS[config.padding] : undefined

	return (
		<RealTooltipContent
			{...props}
			theme={effectiveTheme}
			className={cn(
				getRadiusClass(radius),
				getPxClass(px),
				getPyClass(py),
				className
			)}
		/>
	)
}
