"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { getPaddingClass, getRadiusClass } from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	DRAWER_PADDING_PRESETS,
	DRAWER_RADIUS_PRESETS,
	type DrawerDirection,
	type DrawerRadiusPreset,
	type DrawerVariant,
} from "@/registry/component-presets/drawer-presets"
import {
	Drawer as RealDrawer,
	DrawerBody,
	DrawerClose,
	DrawerContent as RealDrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
	type DrawerCloseProps,
	type DrawerContextType,
	type DrawerDescriptionProps,
	type DrawerFooterProps,
	type DrawerHeaderProps,
	type DrawerTitleProps,
	type DrawerWrapperProps,
} from "@/registry/ui/drawer"

export {
	DrawerBody,
	DrawerClose,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
}
export type {
	DrawerCloseProps,
	DrawerContextType,
	DrawerDescriptionProps,
	DrawerFooterProps,
	DrawerHeaderProps,
	DrawerTitleProps,
	DrawerWrapperProps,
}

type DrawerThemerContextValue = {
	variant: DrawerVariant
	direction: DrawerDirection
}

const DrawerThemerContext = React.createContext<DrawerThemerContextValue>({
	variant: "default",
	direction: "right",
})

// Static directional radius maps so Tailwind v4 scans every utility.
const DRAWER_ROUNDED_CLASSES: Record<
	DrawerDirection,
	Record<DrawerRadiusPreset, string>
> = {
	right: {
		xs: "rounded-l-none",
		sm: "rounded-l-[6px]",
		md: "rounded-l-[12px]",
		lg: "rounded-l-[16px]",
		xl: "rounded-l-[24px]",
	},
	left: {
		xs: "rounded-r-none",
		sm: "rounded-r-[6px]",
		md: "rounded-r-[12px]",
		lg: "rounded-r-[16px]",
		xl: "rounded-r-[24px]",
	},
	top: {
		xs: "rounded-b-none",
		sm: "rounded-b-[6px]",
		md: "rounded-b-[12px]",
		lg: "rounded-b-[16px]",
		xl: "rounded-b-[24px]",
	},
	bottom: {
		xs: "rounded-t-none",
		sm: "rounded-t-[6px]",
		md: "rounded-t-[12px]",
		lg: "rounded-t-[16px]",
		xl: "rounded-t-[24px]",
	},
}

export function Drawer({
	variant,
	backdrop,
	direction,
	children,
	...props
}: DrawerWrapperProps) {
	const config = useThemerStore((state) => state.params.components.Drawer)
	const effectiveVariant = variant ?? config?.variant ?? "default"
	const effectiveBackdrop = backdrop ?? config?.backdrop ?? "overlay"
	const effectiveDirection = direction ?? config?.direction ?? "right"

	const ctxValue = React.useMemo(
		() => ({ variant: effectiveVariant, direction: effectiveDirection }),
		[effectiveVariant, effectiveDirection]
	)

	return (
		<DrawerThemerContext.Provider value={ctxValue}>
			<RealDrawer
				{...props}
				variant={effectiveVariant}
				backdrop={effectiveBackdrop}
				direction={effectiveDirection}>
				{children}
			</RealDrawer>
		</DrawerThemerContext.Provider>
	)
}

export function DrawerContent({
	className,
	...props
}: React.ComponentPropsWithRef<typeof RealDrawerContent>) {
	const { variant, direction } = React.useContext(DrawerThemerContext)
	const config = useThemerStore((state) => state.params.components.Drawer)
	const radiusPreset = config?.radius
	const padding = config?.padding
		? DRAWER_PADDING_PRESETS[config.padding]
		: undefined

	const radiusClass =
		radiusPreset === undefined
			? undefined
			: variant === "float"
				? getRadiusClass(DRAWER_RADIUS_PRESETS[radiusPreset])
				: variant === "rounded"
					? DRAWER_ROUNDED_CLASSES[direction][radiusPreset]
					: undefined

	return (
		<RealDrawerContent
			{...props}
			className={cn(radiusClass, getPaddingClass(padding), className)}
		/>
	)
}
