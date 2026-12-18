"use client"

import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import {
	ALERT_DIALOG_FOOTER_PADDING_PRESETS,
	ALERT_DIALOG_PADDING_PRESETS,
	ALERT_DIALOG_RADIUS_PRESETS,
} from "@/registry/component-presets/alert-dialog-presets"
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent as RealAlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter as RealAlertDialogFooter,
	AlertDialogHeader as RealAlertDialogHeader,
	AlertDialogOverlay as RealAlertDialogOverlay,
	AlertDialogPortal,
	AlertDialogTitle,
	AlertDialogTrigger,
	alertDialogOverlayVariants,
	type AlertDialogActionProps,
	type AlertDialogCancelProps,
	type AlertDialogContentProps,
	type AlertDialogDescriptionProps,
	type AlertDialogFooterProps,
	type AlertDialogHeaderProps,
	type AlertDialogOverlayProps,
	type AlertDialogPortalProps,
	type AlertDialogProps,
	type AlertDialogTitleProps,
	type AlertDialogTriggerProps,
	type Backdrop,
} from "@/registry/ui/alert-dialog"

export {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogDescription,
	AlertDialogPortal,
	AlertDialogTitle,
	AlertDialogTrigger,
	alertDialogOverlayVariants,
}
export type {
	AlertDialogActionProps,
	AlertDialogCancelProps,
	AlertDialogContentProps,
	AlertDialogDescriptionProps,
	AlertDialogFooterProps,
	AlertDialogHeaderProps,
	AlertDialogOverlayProps,
	AlertDialogPortalProps,
	AlertDialogProps,
	AlertDialogTitleProps,
	AlertDialogTriggerProps,
	Backdrop,
}

const getRadiusClass = (radius?: number) => {
	if (radius === undefined) return undefined
	if (radius >= 999) return "rounded-full"
	if (radius === 0) return "rounded-none"
	return `rounded-[${radius}px]`
}

export function AlertDialogOverlay({
	backdrop,
	...props
}: AlertDialogOverlayProps) {
	const configBackdrop = useThemerStore(
		(state) => state.params.components.AlertDialog?.backdrop
	)

	return (
		<RealAlertDialogOverlay
			{...props}
			backdrop={backdrop ?? configBackdrop ?? "overlay"}
		/>
	)
}

export function AlertDialogContent({
	backdrop,
	className,
	...props
}: AlertDialogContentProps) {
	const config = useThemerStore((state) => state.params.components.AlertDialog)
	const radius = config?.radius
		? ALERT_DIALOG_RADIUS_PRESETS[config.radius]
		: undefined

	return (
		<RealAlertDialogContent
			{...props}
			backdrop={backdrop ?? config?.backdrop ?? "overlay"}
			className={cn(getRadiusClass(radius), className)}
		/>
	)
}

export function AlertDialogHeader({
	className,
	...props
}: AlertDialogHeaderProps) {
	const paddingPreset = useThemerStore(
		(state) => state.params.components.AlertDialog?.padding
	)
	const px = paddingPreset
		? ALERT_DIALOG_PADDING_PRESETS[paddingPreset]
		: undefined

	return (
		<RealAlertDialogHeader
			{...props}
			className={cn(px !== undefined && `p-[${px}px]`, className)}
		/>
	)
}

export function AlertDialogFooter({
	className,
	...props
}: AlertDialogFooterProps) {
	const paddingPreset = useThemerStore(
		(state) => state.params.components.AlertDialog?.padding
	)
	const px = paddingPreset
		? ALERT_DIALOG_FOOTER_PADDING_PRESETS[paddingPreset]
		: undefined

	return (
		<RealAlertDialogFooter
			{...props}
			className={cn(px !== undefined && `p-[${px}px]`, className)}
		/>
	)
}
