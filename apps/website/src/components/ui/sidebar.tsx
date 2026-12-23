"use client"

import { cn } from "@/lib/utils"
import { getPxClass, getRadiusClass } from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	SIDEBAR_PADDING_PRESETS,
	SIDEBAR_RADIUS_PRESETS,
} from "@/registry/component-presets/sidebar-presets"
import {
	Sidebar as RealSidebar,
	SidebarCollapsible,
	SidebarCollapsibleContent,
	SidebarCollapsibleTrigger,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupAction,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarInput,
	SidebarInset,
	SidebarMenu,
	SidebarMenuAction,
	SidebarMenuBadge,
	SidebarMenuButton as RealSidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSkeleton,
	SidebarMenuSub,
	SidebarMenuSubButton as RealSidebarMenuSubButton,
	SidebarMenuSubItem,
	SidebarProvider,
	SidebarRail,
	SidebarResizeHandle,
	SidebarSeparator,
	SidebarTrigger,
	sidebarMenuButtonVariants,
	useIsMobile,
	useSidebar,
	useSidebarResize,
	type SidebarContentProps,
	type SidebarContextProps,
	type SidebarFooterProps,
	type SidebarGroupActionProps,
	type SidebarGroupContentProps,
	type SidebarGroupLabelProps,
	type SidebarGroupProps,
	type SidebarHeaderProps,
	type SidebarInputProps,
	type SidebarInsetProps,
	type SidebarMenuActionProps,
	type SidebarMenuBadgeProps,
	type SidebarMenuButtonProps,
	type SidebarMenuItemProps,
	type SidebarMenuProps,
	type SidebarMenuSkeletonProps,
	type SidebarMenuSubButtonProps,
	type SidebarMenuSubItemProps,
	type SidebarMenuSubProps,
	type SidebarProps,
	type SidebarProviderProps,
	type SidebarRailProps,
	type SidebarResizeHandleProps,
	type SidebarSeparatorProps,
	type SidebarTriggerProps,
} from "@/registry/ui/sidebar"

export {
	SidebarCollapsible,
	SidebarCollapsibleContent,
	SidebarCollapsibleTrigger,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupAction,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarInput,
	SidebarInset,
	SidebarMenu,
	SidebarMenuAction,
	SidebarMenuBadge,
	SidebarMenuItem,
	SidebarMenuSkeleton,
	SidebarMenuSub,
	SidebarMenuSubItem,
	SidebarProvider,
	SidebarRail,
	SidebarResizeHandle,
	SidebarSeparator,
	SidebarTrigger,
	sidebarMenuButtonVariants,
	useIsMobile,
	useSidebar,
	useSidebarResize,
	type SidebarContentProps,
	type SidebarContextProps,
	type SidebarFooterProps,
	type SidebarGroupActionProps,
	type SidebarGroupContentProps,
	type SidebarGroupLabelProps,
	type SidebarGroupProps,
	type SidebarHeaderProps,
	type SidebarInputProps,
	type SidebarInsetProps,
	type SidebarMenuActionProps,
	type SidebarMenuBadgeProps,
	type SidebarMenuButtonProps,
	type SidebarMenuItemProps,
	type SidebarMenuProps,
	type SidebarMenuSkeletonProps,
	type SidebarMenuSubButtonProps,
	type SidebarMenuSubItemProps,
	type SidebarMenuSubProps,
	type SidebarProps,
	type SidebarProviderProps,
	type SidebarRailProps,
	type SidebarResizeHandleProps,
	type SidebarSeparatorProps,
	type SidebarTriggerProps,
}

export function Sidebar({ theme, ...props }: SidebarProps) {
	const storeTheme = useThemerStore(
		(state) => state.params.components.Sidebar?.theme
	)
	return <RealSidebar {...props} theme={theme ?? storeTheme ?? "default"} />
}

export function SidebarMenuButton({
	variant,
	className,
	...props
}: SidebarMenuButtonProps) {
	const config = useThemerStore((state) => state.params.components.Sidebar)
	const radius = config?.radius
		? SIDEBAR_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? SIDEBAR_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealSidebarMenuButton
			{...props}
			variant={variant ?? config?.variant ?? "neutral"}
			className={cn(getRadiusClass(radius), getPxClass(px), className)}
		/>
	)
}

export function SidebarMenuSubButton({
	className,
	...props
}: SidebarMenuSubButtonProps) {
	const config = useThemerStore((state) => state.params.components.Sidebar)
	const radius = config?.radius
		? SIDEBAR_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? SIDEBAR_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealSidebarMenuSubButton
			{...props}
			className={cn(getRadiusClass(radius), getPxClass(px), className)}
		/>
	)
}
