"use client"

import { cn } from "@/lib/utils"
import { getPaddingClass, getRadiusClass } from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	DIALOG_PADDING_PRESETS,
	DIALOG_RADIUS_PRESETS,
} from "@/registry/component-presets/dialog-presets"
import {
	Dialog,
	DialogBody,
	DialogClose,
	DialogContent as RealDialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogOverlay as RealDialogOverlay,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
	dialogOverlayVariants,
	type Backdrop,
	type DialogContentProps,
	type DialogDescriptionProps,
	type DialogFooterProps,
	type DialogHeaderProps,
	type DialogOverlayProps,
	type DialogProps,
	type DialogTitleProps,
} from "@/registry/ui/dialog"

export {
	Dialog,
	DialogBody,
	DialogClose,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
	dialogOverlayVariants,
}
export type {
	Backdrop,
	DialogContentProps,
	DialogDescriptionProps,
	DialogFooterProps,
	DialogHeaderProps,
	DialogOverlayProps,
	DialogProps,
	DialogTitleProps,
}

export function DialogOverlay({ backdrop, ...props }: DialogOverlayProps) {
	const configBackdrop = useThemerStore(
		(state) => state.params.components.Dialog?.backdrop
	)

	return (
		<RealDialogOverlay
			{...props}
			backdrop={backdrop ?? configBackdrop ?? "blackOverlay"}
		/>
	)
}

export function DialogContent({
	backdrop,
	closeButton,
	className,
	...props
}: DialogContentProps) {
	const config = useThemerStore((state) => state.params.components.Dialog)
	const radius = config?.radius
		? DIALOG_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? DIALOG_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealDialogContent
			{...props}
			backdrop={backdrop ?? config?.backdrop ?? "blackOverlay"}
			closeButton={closeButton ?? config?.closeButton ?? "hidden"}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}
