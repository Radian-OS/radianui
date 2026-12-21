"use client"

import { cn } from "@/lib/utils"
import { getPaddingClass, getRadiusClass } from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	COLLAPSIBLE_PADDING_PRESETS,
	COLLAPSIBLE_RADIUS_PRESETS,
} from "@/registry/component-presets/collapsible-presets"
import {
	Collapsible,
	CollapsibleContent as RealCollapsibleContent,
	CollapsibleTrigger,
	type CollapsibleContentProps,
	type CollapsibleProps,
	type CollapsibleTriggerProps,
} from "@/registry/ui/collapsible"

export {
	Collapsible,
	CollapsibleTrigger,
	type CollapsibleContentProps,
	type CollapsibleProps,
	type CollapsibleTriggerProps,
}

export function CollapsibleContent({
	className,
	...props
}: CollapsibleContentProps) {
	const config = useThemerStore((state) => state.params.components.Collapsible)
	const radius = config?.radius
		? COLLAPSIBLE_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? COLLAPSIBLE_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealCollapsibleContent
			{...props}
			className={cn(
				className,
				getRadiusClass(radius),
				getPaddingClass(padding)
			)}
		/>
	)
}
