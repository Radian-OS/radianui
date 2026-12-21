"use client"

import { cn } from "@/lib/utils"
import { getPaddingClass, getRadiusClass } from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	HOVER_CARD_PADDING_PRESETS,
	HOVER_CARD_RADIUS_PRESETS,
} from "@/registry/component-presets/hover-card-presets"
import {
	HoverCard,
	HoverCardContent as RealHoverCardContent,
	HoverCardTrigger,
	type HoverCardContentProps,
	type HoverCardProps,
	type HoverCardTriggerProps,
} from "@/registry/ui/hover-card"

export { HoverCard, HoverCardTrigger }
export type { HoverCardContentProps, HoverCardProps, HoverCardTriggerProps }

export function HoverCardContent({
	className,
	...props
}: HoverCardContentProps) {
	const config = useThemerStore((state) => state.params.components.HoverCard)
	const radius = config?.radius
		? HOVER_CARD_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? HOVER_CARD_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealHoverCardContent
			{...props}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}
