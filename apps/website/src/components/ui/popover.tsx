"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { getPaddingClass, getRadiusClass } from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	POPOVER_PADDING_PRESETS,
	POPOVER_RADIUS_PRESETS,
} from "@/registry/component-presets/popover-presets"
import {
	Popover,
	PopoverAnchor,
	PopoverContent as RealPopoverContent,
	PopoverTrigger,
} from "@/registry/ui/popover"

export { Popover, PopoverAnchor, PopoverTrigger }

export function PopoverContent({
	className,
	...props
}: React.ComponentProps<typeof RealPopoverContent>) {
	const config = useThemerStore((state) => state.params.components.Popover)
	const radius = config?.radius
		? POPOVER_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? POPOVER_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealPopoverContent
			{...props}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}
