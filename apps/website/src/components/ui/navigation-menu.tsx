"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
	getPaddingClass,
	getPxClass,
	getPyClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	NAVIGATION_MENU_CONTENT_PADDING_PRESETS,
	NAVIGATION_MENU_ITEM_RADIUS_PRESETS,
	NAVIGATION_MENU_PADDING_PRESETS,
	NAVIGATION_MENU_RADIUS_PRESETS,
	NAVIGATION_MENU_TRIGGER_PY_PRESETS,
} from "@/registry/component-presets/navigation-menu-presets"
import {
	NavigationMenu as RealNavigationMenu,
	NavigationMenuContent as RealNavigationMenuContent,
	NavigationMenuIndicator,
	NavigationMenuItem,
	NavigationMenuLink as RealNavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger as RealNavigationMenuTrigger,
	NavigationMenuViewport as RealNavigationMenuViewport,
	navigationMenuTriggerStyle,
} from "@/registry/ui/navigation-menu"

export {
	NavigationMenuIndicator,
	NavigationMenuItem,
	NavigationMenuList,
	navigationMenuTriggerStyle,
}

const CONTENT_NO_VIEWPORT_RADIUS_CLASSES: Record<number, string> = {
	0: "group-data-[viewport=false]/navigation-menu:rounded-none",
	4: "group-data-[viewport=false]/navigation-menu:rounded-[4px]",
	6: "group-data-[viewport=false]/navigation-menu:rounded-[6px]",
	10: "group-data-[viewport=false]/navigation-menu:rounded-[10px]",
	16: "group-data-[viewport=false]/navigation-menu:rounded-[16px]",
}

export function NavigationMenu({
	viewportClassName,
	...props
}: React.ComponentProps<typeof RealNavigationMenu>) {
	const radiusPreset = useThemerStore(
		(state) => state.params.components.NavigationMenu?.radius
	)
	const radius = radiusPreset
		? NAVIGATION_MENU_RADIUS_PRESETS[radiusPreset]
		: undefined

	return (
		<RealNavigationMenu
			{...props}
			viewportClassName={cn(getRadiusClass(radius), viewportClassName)}
		/>
	)
}

export function NavigationMenuTrigger({
	className,
	...props
}: React.ComponentProps<typeof RealNavigationMenuTrigger>) {
	const config = useThemerStore(
		(state) => state.params.components.NavigationMenu
	)
	const radius = config?.radius
		? NAVIGATION_MENU_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? NAVIGATION_MENU_PADDING_PRESETS[config.padding]
		: undefined
	const py = config?.padding
		? NAVIGATION_MENU_TRIGGER_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealNavigationMenuTrigger
			{...props}
			className={cn(
				getRadiusClass(radius),
				getPxClass(px),
				getPyClass(py),
				className
			)}
		/>
	)
}

export function NavigationMenuContent({
	className,
	...props
}: React.ComponentProps<typeof RealNavigationMenuContent>) {
	const config = useThemerStore(
		(state) => state.params.components.NavigationMenu
	)
	const radius = config?.radius
		? NAVIGATION_MENU_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? NAVIGATION_MENU_CONTENT_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealNavigationMenuContent
			{...props}
			className={cn(
				getRadiusClass(radius),
				radius !== undefined && CONTENT_NO_VIEWPORT_RADIUS_CLASSES[radius],
				getPaddingClass(padding),
				className
			)}
		/>
	)
}

export function NavigationMenuViewport({
	className,
	...props
}: React.ComponentProps<typeof RealNavigationMenuViewport>) {
	const radiusPreset = useThemerStore(
		(state) => state.params.components.NavigationMenu?.radius
	)
	const radius = radiusPreset
		? NAVIGATION_MENU_RADIUS_PRESETS[radiusPreset]
		: undefined

	return (
		<RealNavigationMenuViewport
			{...props}
			className={cn(getRadiusClass(radius), className)}
		/>
	)
}

export function NavigationMenuLink({
	className,
	...props
}: React.ComponentProps<typeof RealNavigationMenuLink>) {
	const config = useThemerStore(
		(state) => state.params.components.NavigationMenu
	)
	const radius = config?.radius
		? NAVIGATION_MENU_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? NAVIGATION_MENU_CONTENT_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealNavigationMenuLink
			{...props}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}
