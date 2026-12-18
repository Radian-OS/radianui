"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
	CARD_FOOTER_PADDING_CLASSES,
	CARD_HEADER_PADDING_CLASSES,
	getPxClass,
	getPyClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	CARD_PADDING_PRESETS,
	CARD_RADIUS_PRESETS,
} from "@/registry/component-presets/card-presets"
import {
	Card as RealCard,
	CardAction,
	CardContent as RealCardContent,
	CardDescription,
	CardFooter as RealCardFooter,
	CardHeader as RealCardHeader,
	CardTitle,
} from "@/registry/ui/card"

export { CardAction, CardDescription, CardTitle }

export function Card({ className, ...props }: React.ComponentProps<"div">) {
	const config = useThemerStore((state) => state.params.components.Card)
	const radius = config?.radius ? CARD_RADIUS_PRESETS[config.radius] : undefined
	const padding = config?.padding
		? CARD_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealCard
			{...props}
			className={cn(getRadiusClass(radius), getPyClass(padding), className)}
		/>
	)
}

export function CardHeader({
	className,
	...props
}: React.ComponentProps<"div">) {
	const paddingPreset = useThemerStore(
		(state) => state.params.components.Card?.padding
	)
	const px = paddingPreset ? CARD_PADDING_PRESETS[paddingPreset] : undefined

	return (
		<RealCardHeader
			{...props}
			className={cn(
				px !== undefined && CARD_HEADER_PADDING_CLASSES[px],
				className
			)}
		/>
	)
}

export function CardContent({
	className,
	...props
}: React.ComponentProps<"div">) {
	const paddingPreset = useThemerStore(
		(state) => state.params.components.Card?.padding
	)
	const px = paddingPreset ? CARD_PADDING_PRESETS[paddingPreset] : undefined

	return (
		<RealCardContent {...props} className={cn(getPxClass(px), className)} />
	)
}

export function CardFooter({
	className,
	...props
}: React.ComponentProps<"div">) {
	const paddingPreset = useThemerStore(
		(state) => state.params.components.Card?.padding
	)
	const px = paddingPreset ? CARD_PADDING_PRESETS[paddingPreset] : undefined

	return (
		<RealCardFooter
			{...props}
			className={cn(
				px !== undefined && CARD_FOOTER_PADDING_CLASSES[px],
				className
			)}
		/>
	)
}
