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
	CONTEXT_MENU_ITEM_PX_PRESETS,
	CONTEXT_MENU_ITEM_PY_PRESETS,
	CONTEXT_MENU_ITEM_RADIUS_PRESETS,
	CONTEXT_MENU_PADDING_PRESETS,
	CONTEXT_MENU_RADIUS_PRESETS,
} from "@/registry/component-presets/context-menu-presets"
import {
	ContextMenu,
	ContextMenuCheckboxItem as RealContextMenuCheckboxItem,
	ContextMenuContent as RealContextMenuContent,
	ContextMenuGroup,
	ContextMenuItem as RealContextMenuItem,
	ContextMenuLabel,
	ContextMenuPortal,
	ContextMenuRadioGroup,
	ContextMenuRadioItem as RealContextMenuRadioItem,
	ContextMenuSeparator,
	ContextMenuShortcut,
	ContextMenuSub,
	ContextMenuSubContent as RealContextMenuSubContent,
	ContextMenuSubTrigger as RealContextMenuSubTrigger,
	ContextMenuTrigger,
} from "@/registry/ui/context-menu"

export {
	ContextMenu,
	ContextMenuGroup,
	ContextMenuLabel,
	ContextMenuPortal,
	ContextMenuRadioGroup,
	ContextMenuSeparator,
	ContextMenuShortcut,
	ContextMenuSub,
	ContextMenuTrigger,
}

export function ContextMenuContent({
	className,
	...props
}: React.ComponentProps<typeof RealContextMenuContent>) {
	const config = useThemerStore((state) => state.params.components.ContextMenu)
	const radius = config?.radius
		? CONTEXT_MENU_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? CONTEXT_MENU_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealContextMenuContent
			{...props}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}

export function ContextMenuSubContent({
	className,
	...props
}: React.ComponentProps<typeof RealContextMenuSubContent>) {
	const config = useThemerStore((state) => state.params.components.ContextMenu)
	const radius = config?.radius
		? CONTEXT_MENU_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? CONTEXT_MENU_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealContextMenuSubContent
			{...props}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}

export function ContextMenuItem({
	className,
	...props
}: React.ComponentProps<typeof RealContextMenuItem>) {
	const config = useThemerStore((state) => state.params.components.ContextMenu)
	const radius = config?.radius
		? CONTEXT_MENU_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? CONTEXT_MENU_ITEM_PX_PRESETS[config.padding]
		: undefined
	const py = config?.padding
		? CONTEXT_MENU_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealContextMenuItem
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

export function ContextMenuSubTrigger({
	className,
	...props
}: React.ComponentProps<typeof RealContextMenuSubTrigger>) {
	const config = useThemerStore((state) => state.params.components.ContextMenu)
	const radius = config?.radius
		? CONTEXT_MENU_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? CONTEXT_MENU_ITEM_PX_PRESETS[config.padding]
		: undefined
	const py = config?.padding
		? CONTEXT_MENU_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealContextMenuSubTrigger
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

export function ContextMenuCheckboxItem({
	className,
	...props
}: React.ComponentProps<typeof RealContextMenuCheckboxItem>) {
	const config = useThemerStore((state) => state.params.components.ContextMenu)
	const radius = config?.radius
		? CONTEXT_MENU_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const py = config?.padding
		? CONTEXT_MENU_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealContextMenuCheckboxItem
			{...props}
			className={cn(getRadiusClass(radius), getPyClass(py), className)}
		/>
	)
}

export function ContextMenuRadioItem({
	className,
	...props
}: React.ComponentProps<typeof RealContextMenuRadioItem>) {
	const config = useThemerStore((state) => state.params.components.ContextMenu)
	const radius = config?.radius
		? CONTEXT_MENU_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const py = config?.padding
		? CONTEXT_MENU_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealContextMenuRadioItem
			{...props}
			className={cn(getRadiusClass(radius), getPyClass(py), className)}
		/>
	)
}
