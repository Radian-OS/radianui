"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
	ROUNDED_TB_CLASSES,
	getPaddingClass,
	getPbClass,
	getPxClass,
	getPyClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	ACCORDION_PADDING_PRESETS,
	ACCORDION_RADIUS_PRESETS,
	type AccordionVariant,
} from "@/registry/component-presets/accordion-presets"
import {
	Accordion as RealAccordion,
	AccordionContent as RealAccordionContent,
	AccordionItem as RealAccordionItem,
	AccordionTrigger as RealAccordionTrigger,
	type AccordionContentProps,
	type AccordionContextType,
	type AccordionItemProps,
	type AccordionProps,
	type AccordionTriggerProps,
} from "@/registry/ui/accordion"

export type {
	AccordionContentProps,
	AccordionContextType,
	AccordionItemProps,
	AccordionProps,
	AccordionTriggerProps,
}

const AccordionThemerContext = React.createContext<AccordionVariant>("box")

export function Accordion({
	variant,
	indicator,
	className,
	children,
	...props
}: AccordionProps) {
	const config = useThemerStore((state) => state.params.components.Accordion)
	const effectiveVariant = variant ?? config?.variant ?? "box"
	const effectiveIndicator = indicator ?? config?.indicator ?? "chevron"
	const radius = config?.radius
		? ACCORDION_RADIUS_PRESETS[config.radius]
		: undefined

	return (
		<AccordionThemerContext.Provider value={effectiveVariant}>
			<RealAccordion
				{...props}
				variant={effectiveVariant}
				indicator={effectiveIndicator}
				className={cn(
					effectiveVariant === "table" && getRadiusClass(radius),
					className
				)}>
				{children}
			</RealAccordion>
		</AccordionThemerContext.Provider>
	)
}

export function AccordionItem({ className, ...props }: AccordionItemProps) {
	const variant = React.useContext(AccordionThemerContext)
	const radiusPreset = useThemerStore(
		(state) => state.params.components.Accordion?.radius
	)
	const radius = radiusPreset
		? ACCORDION_RADIUS_PRESETS[radiusPreset]
		: undefined

	const radiusClass =
		radius === undefined
			? undefined
			: variant === "box"
				? getRadiusClass(radius)
				: variant === "table"
					? ROUNDED_TB_CLASSES[radius]
					: undefined

	return <RealAccordionItem {...props} className={cn(radiusClass, className)} />
}

export function AccordionTrigger({
	className,
	...props
}: AccordionTriggerProps) {
	const variant = React.useContext(AccordionThemerContext)
	const paddingPreset = useThemerStore(
		(state) => state.params.components.Accordion?.padding
	)
	const px = paddingPreset
		? ACCORDION_PADDING_PRESETS[paddingPreset]
		: undefined

	const paddingClass =
		px === undefined
			? undefined
			: variant === "open"
				? getPyClass(px)
				: getPaddingClass(px)

	return (
		<RealAccordionTrigger {...props} className={cn(paddingClass, className)} />
	)
}

export function AccordionContent({
	className,
	...props
}: AccordionContentProps) {
	const variant = React.useContext(AccordionThemerContext)
	const paddingPreset = useThemerStore(
		(state) => state.params.components.Accordion?.padding
	)
	const px = paddingPreset
		? ACCORDION_PADDING_PRESETS[paddingPreset]
		: undefined

	const paddingClass =
		px === undefined
			? undefined
			: variant === "open"
				? getPbClass(px)
				: cn(getPxClass(px), getPbClass(px))

	return (
		<RealAccordionContent {...props} className={cn(paddingClass, className)} />
	)
}
