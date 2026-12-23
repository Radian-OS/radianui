"use client"

import React from "react"
import { type VariantProps, cva } from "class-variance-authority"
import { Drawer as DrawerPrimitives } from "vaul"
import { cn } from "@/lib/utils"

export type DrawerContextType = {
	backdrop: VariantProps<typeof backdropVariants>["backdrop"]
	variant: VariantProps<typeof drawerVariants>["variant"]
	handle: boolean
	direction: VariantProps<typeof drawerVariants>["direction"]
}

export type DrawerWrapperProps = VariantProps<typeof drawerVariants> &
	React.ComponentProps<typeof DrawerPrimitives.Root> & {
		backdrop?: VariantProps<typeof backdropVariants>["backdrop"]
		variant?: VariantProps<typeof drawerVariants>["variant"]
		handle?: boolean
		className?: string
	}

export type DrawerHeaderProps = {
	children: React.ReactNode
	className?: string
}

export type DrawerTitleProps = {
	children: React.ReactNode
	className?: string
}

export type DrawerDescriptionProps = {
	children: React.ReactNode
	className?: string
}

export type DrawerFooterProps = {
	children: React.ReactNode
	className?: string
}

export type DrawerCloseProps = {
	children: React.ReactNode
}

const drawerVariants = cva(
	"cn-drawer-surface bg-bg fixed z-50 flex flex-col gap-5 overflow-hidden",
	{
		variants: {
			variant: {
				float: "outline-border rounded-xl shadow-lg outline",
				default: "outline-border outline",
				rounded: "outline-border rounded-xl outline",
			},
			direction: {
				top: "top-0 left-0 h-fit max-h-full w-full",
				bottom: "bottom-0 left-0 h-fit max-h-full w-full",
				right: "top-0 right-0 h-full w-fit max-w-full",
				left: "top-0 left-0 h-full w-fit max-w-full",
			},
			handle: {
				true: "",
				false: "p-5",
			},
		},
		defaultVariants: {
			direction: "right",
			variant: "default",
			handle: false,
		},

		compoundVariants: [
			// Float variants (existing)
			{
				variant: "float",
				direction: "top",
				className: "top-2 left-2 w-[calc(100%-1rem)]",
			},
			{
				variant: "float",
				direction: "bottom",
				className: "bottom-2 left-2 w-[calc(100%-1rem)]",
			},
			{
				variant: "float",
				direction: "left",
				className: "top-2 left-2 h-[calc(100%-1rem)]",
			},
			{
				variant: "float",
				direction: "right",
				className: "top-2 right-2 h-[calc(100%-1rem)]",
			},
			// Padding variants with handle
			{
				handle: true,
				direction: "top",
				className: "pt-5 pr-5 pb-7.5 pl-5",
			},
			{
				handle: true,
				direction: "bottom",
				className: "pt-7.5 pr-5 pb-5 pl-5",
			},
			{
				handle: true,
				direction: "left",
				className: "pt-5 pr-7.5 pb-5 pl-5",
			},
			{
				handle: true,
				direction: "right",
				className: "pt-5 pr-5 pb-5 pl-7.5",
			},
			{
				variant: "rounded",
				direction: "top",
				className: "cn-drawer-surface-top rounded-b-xl",
			},
			{
				variant: "rounded",
				direction: "bottom",
				className: "cn-drawer-surface-bottom rounded-t-xl",
			},
			{
				variant: "rounded",
				direction: "left",
				className: "cn-drawer-surface-left rounded-r-xl",
			},
			{
				variant: "rounded",
				direction: "right",
				className: "cn-drawer-surface-right rounded-l-xl",
			},
		],
	}
)

const backdropVariants = cva("fixed z-50", {
	variants: {
		backdrop: {
			overlay: "cn-drawer-overlay inset-0 bg-black/50",
			blur: "inset-0 backdrop-blur-sm",
			transparent: "inset-0 backdrop-blur-none",
		},
	},
	defaultVariants: {
		backdrop: "overlay",
	},
})

const handleVariants = cva(
	"cn-drawer-pill-handle bg-border! absolute! z-50! max-h-20! max-w-1.5! rounded-full!",
	{
		variants: {
			direction: {
				left: "top-1/2! right-3! h-full! w-1.5! -translate-y-1/2!",
				right: "top-1/2! left-3! h-full! w-1.5! -translate-y-1/2!",
				top: "bottom-3! left-1/2! h-1.5! w-full! max-w-20! -translate-x-1/2!",
				bottom: "top-3! left-1/2! h-1.5! w-full! max-w-20! -translate-x-1/2!",
			},
		},
		defaultVariants: {
			direction: "right",
		},
	}
)

const DrawerContext = React.createContext<DrawerContextType | null>(null)

function useDrawer() {
	const context = React.use(DrawerContext)
	if (!context) {
		throw new Error("useDrawer must be used within DrawerContext")
	}
	return context
}

function Drawer({
	direction = "right",
	variant = "default",
	children,
	backdrop = "overlay",
	handle = false,
	...props
}: DrawerWrapperProps) {
	const ctxValues = React.useMemo(
		() => ({ direction, variant, backdrop, handle }),
		[direction, variant, backdrop, handle]
	)

	return (
		<DrawerContext value={ctxValues}>
			<DrawerPrimitives.Root direction={direction} {...props}>
				{children}
			</DrawerPrimitives.Root>
		</DrawerContext>
	)
}

function DrawerTrigger({
	asChild,
	children,
	...props
}: React.ComponentPropsWithRef<typeof DrawerPrimitives.Trigger>) {
	return (
		<DrawerPrimitives.Trigger asChild {...props}>
			{asChild ? children : <span>{children}</span>}
		</DrawerPrimitives.Trigger>
	)
}

function DrawerContent({
	children,
	className,
	...props
}: React.ComponentPropsWithRef<typeof DrawerPrimitives.Content>) {
	const { backdrop, direction, handle, variant } = useDrawer()

	return (
		<DrawerPrimitives.Portal>
			<DrawerPrimitives.Overlay
				className={cn(backdropVariants({ backdrop }))}
			/>
			<DrawerPrimitives.Content
				className={cn(
					drawerVariants({ direction, variant, handle }),
					className
				)}
				{...props}>
				{handle && (
					<DrawerPrimitives.Handle
						className={cn(handleVariants({ direction }))}
					/>
				)}
				{children}
			</DrawerPrimitives.Content>
		</DrawerPrimitives.Portal>
	)
}

function DrawerHeader({ children, className }: DrawerHeaderProps) {
	return <div className={cn("flex flex-col gap-1", className)}>{children}</div>
}

function DrawerTitle({ children, className }: DrawerTitleProps) {
	return (
		<DrawerPrimitives.Title className={cn("text-lg font-semibold", className)}>
			{children}
		</DrawerPrimitives.Title>
	)
}

function DrawerDescription({ children, className }: DrawerDescriptionProps) {
	return (
		<DrawerPrimitives.Description
			className={cn("text-fg-secondary gap-1 text-sm", className)}>
			{children}
		</DrawerPrimitives.Description>
	)
}

function DrawerBody({ children, className }: DrawerDescriptionProps) {
	return (
		<div className={cn("no-scrollbar flex-grow overflow-auto", className)}>
			{children}
		</div>
	)
}

function DrawerFooter({ children, className }: DrawerFooterProps) {
	return (
		<div className={cn("flex items-end justify-end gap-2", className)}>
			{children}
		</div>
	)
}

function DrawerClose({ children }: DrawerCloseProps) {
	return <DrawerPrimitives.Close asChild>{children}</DrawerPrimitives.Close>
}

export {
	Drawer,
	DrawerTrigger,
	DrawerContent,
	DrawerBody,
	DrawerClose,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
}
