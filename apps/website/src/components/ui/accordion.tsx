"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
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

const getRadiusToken = (radius?: number) => {
	if (radius === undefined) return undefined
	if (radius >= 999) return "full"
	if (radius === 0) return "none"
	return `[${radius}px]`
}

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
	const radiusToken = config?.radius
		? getRadiusToken(ACCORDION_RADIUS_PRESETS[config.radius])
		: undefined

	return (
		<AccordionThemerContext.Provider value={effectiveVariant}>
			<RealAccordion
				{...props}
				variant={effectiveVariant}
				indicator={effectiveIndicator}
				className={cn(
					effectiveVariant === "table" &&
						radiusToken &&
						`rounded-${radiusToken}`,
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
	const radiusToken = radiusPreset
		? getRadiusToken(ACCORDION_RADIUS_PRESETS[radiusPreset])
		: undefined

	const radiusClass =
		radiusToken === undefined
			? undefined
			: variant === "box"
				? `rounded-${radiusToken}`
				: variant === "table"
					? `first:rounded-t-${radiusToken} last:rounded-b-${radiusToken}`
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
				? `py-[${px}px]`
				: `p-[${px}px]`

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
				? `pb-[${px}px]`
				: `px-[${px}px] pb-[${px}px]`

	return (
		<RealAccordionContent {...props} className={cn(paddingClass, className)} />
	)
}
