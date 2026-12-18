"use client"

import { cn } from "@/lib/utils"
import {
	getPaddingClass,
	getPxClass,
	getPyClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	DROPDOWN_MENU_ITEM_PX_PRESETS,
	DROPDOWN_MENU_ITEM_PY_PRESETS,
	DROPDOWN_MENU_ITEM_RADIUS_PRESETS,
	DROPDOWN_MENU_PADDING_PRESETS,
	DROPDOWN_MENU_RADIUS_PRESETS,
} from "@/registry/component-presets/dropdown-menu-presets"
import {
	DropdownMenu as RealDropdownMenu,
	DropdownMenuCheckboxItem as RealDropdownMenuCheckboxItem,
	DropdownMenuContent as RealDropdownMenuContent,
	DropdownMenuDivider,
	DropdownMenuGroup,
	DropdownMenuItem as RealDropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuPortal,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem as RealDropdownMenuRadioItem,
	DropdownMenuShortcut,
	DropdownMenuSub,
	DropdownMenuSubContent as RealDropdownMenuSubContent,
	DropdownMenuSubTrigger as RealDropdownMenuSubTrigger,
	DropdownMenuTrigger,
	type DropdownMenuCheckboxItemProps,
	type DropdownMenuContentProps,
	type DropdownMenuContextType,
	type DropdownMenuDividerProps,
	type DropdownMenuGroupProps,
	type DropdownMenuItemProps,
	type DropdownMenuLabelProps,
	type DropdownMenuPortalProps,
	type DropdownMenuProps,
	type DropdownMenuRadioGroupProps,
	type DropdownMenuRadioItemProps,
	type DropdownMenuShortcutProps,
	type DropdownMenuSubContentProps,
	type DropdownMenuSubProps,
	type DropdownMenuSubTriggerProps,
	type DropdownMenuTriggerProps,
} from "@/registry/ui/dropdown-menu"

export {
	DropdownMenuDivider,
	DropdownMenuGroup,
	DropdownMenuLabel,
	DropdownMenuPortal,
	DropdownMenuRadioGroup,
	DropdownMenuShortcut,
	DropdownMenuSub,
	DropdownMenuTrigger,
}
export type {
	DropdownMenuCheckboxItemProps,
	DropdownMenuContentProps,
	DropdownMenuContextType,
	DropdownMenuDividerProps,
	DropdownMenuGroupProps,
	DropdownMenuItemProps,
	DropdownMenuLabelProps,
	DropdownMenuPortalProps,
	DropdownMenuProps,
	DropdownMenuRadioGroupProps,
	DropdownMenuRadioItemProps,
	DropdownMenuShortcutProps,
	DropdownMenuSubContentProps,
	DropdownMenuSubProps,
	DropdownMenuSubTriggerProps,
	DropdownMenuTriggerProps,
}

export function DropdownMenu({
	indicatorPosition,
	...props
}: DropdownMenuProps) {
	const configPos = useThemerStore(
		(state) => state.params.components.DropdownMenu?.indicatorPosition
	)

	return (
		<RealDropdownMenu
			{...props}
			indicatorPosition={indicatorPosition ?? configPos ?? "right"}
		/>
	)
}

export function DropdownMenuContent({
	className,
	...props
}: DropdownMenuContentProps) {
	const config = useThemerStore((state) => state.params.components.DropdownMenu)
	const radius = config?.radius
		? DROPDOWN_MENU_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? DROPDOWN_MENU_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealDropdownMenuContent
			{...props}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}

export function DropdownMenuSubContent({
	className,
	...props
}: DropdownMenuSubContentProps) {
	const config = useThemerStore((state) => state.params.components.DropdownMenu)
	const radius = config?.radius
		? DROPDOWN_MENU_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? DROPDOWN_MENU_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealDropdownMenuSubContent
			{...props}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}

export function DropdownMenuItem({
	className,
	...props
}: DropdownMenuItemProps) {
	const config = useThemerStore((state) => state.params.components.DropdownMenu)
	const radius = config?.radius
		? DROPDOWN_MENU_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? DROPDOWN_MENU_ITEM_PX_PRESETS[config.padding]
		: undefined
	const py = config?.padding
		? DROPDOWN_MENU_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealDropdownMenuItem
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

export function DropdownMenuSubTrigger({
	className,
	...props
}: DropdownMenuSubTriggerProps) {
	const config = useThemerStore((state) => state.params.components.DropdownMenu)
	const radius = config?.radius
		? DROPDOWN_MENU_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? DROPDOWN_MENU_ITEM_PX_PRESETS[config.padding]
		: undefined
	const py = config?.padding
		? DROPDOWN_MENU_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealDropdownMenuSubTrigger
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

export function DropdownMenuCheckboxItem({
	className,
	...props
}: DropdownMenuCheckboxItemProps) {
	const config = useThemerStore((state) => state.params.components.DropdownMenu)
	const radius = config?.radius
		? DROPDOWN_MENU_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const py = config?.padding
		? DROPDOWN_MENU_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealDropdownMenuCheckboxItem
			{...props}
			className={cn(getRadiusClass(radius), getPyClass(py), className)}
		/>
	)
}

export function DropdownMenuRadioItem({
	className,
	...props
}: DropdownMenuRadioItemProps) {
	const config = useThemerStore((state) => state.params.components.DropdownMenu)
	const radius = config?.radius
		? DROPDOWN_MENU_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const py = config?.padding
		? DROPDOWN_MENU_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealDropdownMenuRadioItem
			{...props}
			className={cn(getRadiusClass(radius), getPyClass(py), className)}
		/>
	)
}
