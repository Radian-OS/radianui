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
	MENUBAR_CONTENT_PADDING_PRESETS,
	MENUBAR_ITEM_PY_PRESETS,
	MENUBAR_ITEM_RADIUS_PRESETS,
	MENUBAR_PADDING_PRESETS,
	MENUBAR_RADIUS_PRESETS,
} from "@/registry/component-presets/menubar-presets"
import {
	Menubar as RealMenubar,
	MenubarCheckboxItem as RealMenubarCheckboxItem,
	MenubarContent as RealMenubarContent,
	MenubarGroup,
	MenubarItem as RealMenubarItem,
	MenubarLabel,
	MenubarMenu,
	MenubarPortal,
	MenubarRadioGroup,
	MenubarRadioItem as RealMenubarRadioItem,
	MenubarSeparator,
	MenubarShortcut,
	MenubarSub,
	MenubarSubContent as RealMenubarSubContent,
	MenubarSubTrigger as RealMenubarSubTrigger,
	MenubarTrigger as RealMenubarTrigger,
} from "@/registry/ui/menubar"

export {
	MenubarGroup,
	MenubarLabel,
	MenubarMenu,
	MenubarPortal,
	MenubarRadioGroup,
	MenubarSeparator,
	MenubarShortcut,
	MenubarSub,
}

export function Menubar({
	className,
	...props
}: React.ComponentProps<typeof RealMenubar>) {
	const radiusPreset = useThemerStore(
		(state) => state.params.components.Menubar?.radius
	)
	const radius = radiusPreset ? MENUBAR_RADIUS_PRESETS[radiusPreset] : undefined

	return (
		<RealMenubar {...props} className={cn(getRadiusClass(radius), className)} />
	)
}

export function MenubarTrigger({
	className,
	...props
}: React.ComponentProps<typeof RealMenubarTrigger>) {
	const config = useThemerStore((state) => state.params.components.Menubar)
	const radius = config?.radius
		? MENUBAR_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? MENUBAR_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealMenubarTrigger
			{...props}
			className={cn(getRadiusClass(radius), getPxClass(px), className)}
		/>
	)
}

export function MenubarContent({
	className,
	...props
}: React.ComponentProps<typeof RealMenubarContent>) {
	const config = useThemerStore((state) => state.params.components.Menubar)
	const radius = config?.radius
		? MENUBAR_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? MENUBAR_CONTENT_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealMenubarContent
			{...props}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}

export function MenubarSubContent({
	className,
	...props
}: React.ComponentProps<typeof RealMenubarSubContent>) {
	const config = useThemerStore((state) => state.params.components.Menubar)
	const radius = config?.radius
		? MENUBAR_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? MENUBAR_CONTENT_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealMenubarSubContent
			{...props}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}

export function MenubarItem({
	className,
	...props
}: React.ComponentProps<typeof RealMenubarItem>) {
	const config = useThemerStore((state) => state.params.components.Menubar)
	const radius = config?.radius
		? MENUBAR_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? MENUBAR_PADDING_PRESETS[config.padding]
		: undefined
	const py = config?.padding
		? MENUBAR_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealMenubarItem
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

export function MenubarSubTrigger({
	className,
	...props
}: React.ComponentProps<typeof RealMenubarSubTrigger>) {
	const config = useThemerStore((state) => state.params.components.Menubar)
	const radius = config?.radius
		? MENUBAR_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? MENUBAR_PADDING_PRESETS[config.padding]
		: undefined
	const py = config?.padding
		? MENUBAR_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealMenubarSubTrigger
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

export function MenubarCheckboxItem({
	className,
	...props
}: React.ComponentProps<typeof RealMenubarCheckboxItem>) {
	const config = useThemerStore((state) => state.params.components.Menubar)
	const radius = config?.radius
		? MENUBAR_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const py = config?.padding
		? MENUBAR_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealMenubarCheckboxItem
			{...props}
			className={cn(getRadiusClass(radius), getPyClass(py), className)}
		/>
	)
}

export function MenubarRadioItem({
	className,
	...props
}: React.ComponentProps<typeof RealMenubarRadioItem>) {
	const config = useThemerStore((state) => state.params.components.Menubar)
	const radius = config?.radius
		? MENUBAR_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const py = config?.padding
		? MENUBAR_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealMenubarRadioItem
			{...props}
			className={cn(getRadiusClass(radius), getPyClass(py), className)}
		/>
	)
}
