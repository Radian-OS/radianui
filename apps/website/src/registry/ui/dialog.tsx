import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { type VariantProps, cva } from "class-variance-authority"
import { IconSlot } from "@/registry/icon/icon-library"
import { cn } from "@/lib/utils"

type Backdrop = VariantProps<typeof dialogOverlayVariants>["backdrop"]

type DialogProps = DialogPrimitive.DialogProps

type DialogOverlayProps = React.ComponentPropsWithoutRef<
	typeof DialogPrimitive.Overlay
> & { backdrop?: Backdrop }

type DialogContentProps = React.ComponentPropsWithoutRef<
	typeof DialogPrimitive.Content
> & {
	backdrop?: Backdrop
	closeButton?: "hidden" | "visible" | "hover"
}

type DialogHeaderProps = React.HTMLAttributes<HTMLDivElement>

type DialogFooterProps = React.HTMLAttributes<HTMLDivElement>

type DialogTitleProps = React.ComponentPropsWithoutRef<
	typeof DialogPrimitive.Title
> & {
	closeButton?: "hidden" | "visible"
}

type DialogDescriptionProps = React.ComponentPropsWithoutRef<
	typeof DialogPrimitive.Description
>

const dialogOverlayVariants = cva(
	"data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50",
	{
		variants: {
			backdrop: {
				whiteOverlay: "bg-white/50",
				blackOverlay: "cn-dialog-overlay-backdrop-overlay bg-black/50",
				blur: "cn-dialog-overlay-backdrop-blur",
				transparent: "cn-dialog-overlay-backdrop-transparent",
			},
		},
		defaultVariants: {
			backdrop: "blackOverlay",
		},
	}
)

function Dialog({ children, ...props }: DialogProps) {
	return (
		<DialogPrimitive.Root data-slot="dialog" {...props}>
			{children}
		</DialogPrimitive.Root>
	)
}

const DialogTrigger = DialogPrimitive.Trigger
const DialogPortal = DialogPrimitive.Portal
const DialogClose = DialogPrimitive.Close

function DialogOverlay({
	className,
	backdrop = "blackOverlay",
	...props
}: DialogOverlayProps) {
	return (
		<DialogPrimitive.Overlay
			data-slot="dialog-overlay"
			className={cn(dialogOverlayVariants({ backdrop }), className)}
			{...props}
		/>
	)
}
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

function DialogContent({
	className,
	children,
	backdrop,
	closeButton = "hidden",
	...props
}: DialogContentProps) {
	return (
		<DialogPortal>
			<DialogOverlay backdrop={backdrop} />
			<DialogPrimitive.Content
				data-slot="dialog-content"
				className={cn(
					"data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 cn-dialog-content group fixed top-1/2 left-1/2 z-50 flex w-full max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col duration-200",
					className
				)}
				{...props}>
				{children}
				{closeButton !== "hidden" && (
					<DialogPrimitive.Close asChild>
						<button
							type="button"
							className={cn(
								"cn-dialog-close-button absolute top-3 right-3 box-border inline-flex h-6 w-6 items-center justify-center font-medium whitespace-nowrap hover:cursor-pointer focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none [&>svg]:h-4! [&>svg]:w-4!",
								closeButton === "hover" && "cn-dialog-close-button-hover"
							)}
							aria-label="Close">
							<IconSlot slot="cross" />
						</button>
					</DialogPrimitive.Close>
				)}
			</DialogPrimitive.Content>
		</DialogPortal>
	)
}
DialogContent.displayName = DialogPrimitive.Content.displayName

function DialogHeader({ className, ...props }: DialogHeaderProps) {
	return (
		<div
			data-slot="dialog-header"
			className={cn(
				"cn-dialog-header flex flex-col text-center sm:text-left",
				className
			)}
			{...props}
		/>
	)
}
DialogHeader.displayName = "DialogHeader"

function DialogBody({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) {
	return (
		<div data-slot="dialog-body" className={cn("", className)} {...props} />
	)
}
DialogBody.displayName = "DialogBody"

function DialogFooter({ className, ...props }: DialogFooterProps) {
	return (
		<div
			data-slot="dialog-footer"
			className={cn(
				"cn-dialog-footer flex justify-end [&_svg.size-5]:size-4 [&_svg:not([class*=size-])]:size-4",
				className
			)}
			{...props}
		/>
	)
}
DialogFooter.displayName = "DialogFooter"

function DialogTitle({
	className,
	closeButton = "hidden",
	children,
	...props
}: DialogTitleProps) {
	return (
		<DialogPrimitive.Title
			data-slot="dialog-title"
			className={cn("cn-dialog-title", className)}
			{...props}>
			<span className="self-center">{children}</span>
			{closeButton === "visible" && (
				<DialogPrimitive.Close asChild>
					<button
						type="button"
						aria-label="Close Button"
						className="focus-visible:ring-offset-bg bg-fill2 text-fg-secondary hover:bg-fill1-alpha focus-visible:bg-bg focus-visible:ring-border box-border inline-flex h-6 w-6 items-center justify-center rounded-md p-1 font-medium whitespace-nowrap hover:cursor-pointer focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none [&>svg]:h-4! [&>svg]:w-4!">
						<IconSlot slot="cross" />
					</button>
				</DialogPrimitive.Close>
			)}
		</DialogPrimitive.Title>
	)
}
DialogTitle.displayName = DialogPrimitive.Title.displayName

function DialogDescription({ className, ...props }: DialogDescriptionProps) {
	return (
		<DialogPrimitive.Description
			data-slot="dialog-description"
			className={cn("cn-dialog-description", className)}
			{...props}
		/>
	)
}
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogBody,
	DialogOverlay,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
	dialogOverlayVariants,
	type Backdrop,
	type DialogProps,
	type DialogOverlayProps,
	type DialogContentProps,
	type DialogHeaderProps,
	type DialogFooterProps,
	type DialogTitleProps,
	type DialogDescriptionProps,
}
