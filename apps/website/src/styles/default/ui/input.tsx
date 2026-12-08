import * as React from "react"
import { type VariantProps, cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

export type InputProps = Omit<React.ComponentProps<"input">, "size"> &
	VariantProps<typeof inputVariants>

export type InputAddonProps = React.ComponentProps<"div"> &
	VariantProps<typeof inputAddonVariants>

export type InputGroupProps = React.ComponentProps<"div"> &
	VariantProps<typeof inputGroupVariants>

export type InputWrapperProps = React.ComponentProps<"div"> &
	VariantProps<typeof inputWrapperVariants>

const inputVariants = cva(
	`bg-bg border-alpha text-fg placeholder:text-fg-tertiary focus-visible:ring-primary-focus focus-visible:border-primary disabled:text-fg-disabled disabled:bg-fill2-alpha [&[readonly]]:bg-fill1 file:border-alpha file:text-fg aria-invalid:border-error aria-invalid:ring-error-focus flex w-full items-center border transition-[color,box-shadow] file:h-full file:border-0 file:border-e file:border-solid file:bg-transparent file:p-0 file:font-medium file:not-italic focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 [&[readonly]]:cursor-not-allowed [&[type=file]]:py-0`,
	{
		variants: {
			size: {
				xs: "rounded-control-md h-7 px-2 text-[13px] file:me-1.5 file:pe-1.5",
				sm: "rounded-control-md h-8 px-1.5 text-sm file:me-1.5 file:pe-1.5",
				md: "rounded-control-lg h-9 px-2.5 text-sm file:me-1.5 file:pe-1.5",
				lg: "rounded-control-lg h-10 px-3 text-sm file:me-1.5 file:pe-1.5",
				xl: "rounded-control-lg h-11 px-3 text-base file:me-3.5 file:pe-3.5",
				"2xl":
					"rounded-control-lg h-12 px-3.5 text-base file:me-3.5 file:pe-3.5",
			},
		},
		defaultVariants: {
			size: "md",
		},
	}
)

const inputAddonVariants = cva(
	"bg-elevation-level1 border-alpha text-fg-secondary [&_svg]:text-fg-tertiary flex shrink-0 items-center justify-center border shadow-xs shadow-[rgba(0,0,0,0.05)]",
	{
		variants: {
			size: {
				xs: "h-7 min-w-7 rounded-md px-2 text-[13px] [&_svg:not([class*=size-])]:size-3",
				sm: "h-8 min-w-8 rounded-md px-1.5 text-sm [&_svg:not([class*=size-])]:size-4",
				md: "h-9 min-w-9 rounded-lg px-2.5 text-sm [&_svg:not([class*=size-])]:size-4",
				lg: "h-10 min-w-10 rounded-lg px-3 text-sm [&_svg:not([class*=size-])]:size-4",
				xl: "h-11 min-w-11 rounded-lg px-3 text-base [&_svg:not([class*=size-])]:size-5",
				"2xl":
					"h-12 min-w-12 rounded-lg px-3.5 text-base [&_svg:not([class*=size-])]:size-5",
			},
			mode: {
				default: "",
				icon: "justify-center px-0",
			},
		},
		defaultVariants: {
			size: "md",
			mode: "default",
		},
	}
)

const inputGroupVariants = cva(
	`flex items-stretch [&_:is([data-slot=input],[data-slot=currency-input])]:grow [&_:is([data-slot=input],[data-slot=currency-input])+[data-slot=button]]:rounded-s-none [&_:is([data-slot=input],[data-slot=currency-input])+[data-slot=input-addon]]:rounded-s-none [&_:is([data-slot=input],[data-slot=currency-input])+[data-slot=input-addon]]:border-s-0 [&_:is([data-slot=input],[data-slot=currency-input]):has(+[data-slot=button])]:rounded-e-none [&_:is([data-slot=input],[data-slot=currency-input]):has(+[data-slot=input-addon])]:rounded-e-none [&_[data-slot=button]+:is([data-slot=input],[data-slot=currency-input])]:rounded-s-none [&_[data-slot=datefield]]:grow [&_[data-slot=datefield]+[data-slot=input-addon]]:rounded-s-none [&_[data-slot=datefield]+[data-slot=input-addon]]:border-s-0 [&_[data-slot=datefield]:has(+[data-slot=input-addon])]:[&_:is([data-slot=input],[data-slot=currency-input])]:rounded-e-none [&_[data-slot=input-addon]+:is([data-slot=input],[data-slot=currency-input])]:rounded-s-none [&_[data-slot=input-addon]+[data-slot=datefield]]:[&_:is([data-slot=input],[data-slot=currency-input])]:rounded-s-none [&_[data-slot=input-addon]:has(+:is([data-slot=input],[data-slot=currency-input]))]:rounded-e-none [&_[data-slot=input-addon]:has(+:is([data-slot=input],[data-slot=currency-input]))]:border-e-0 [&_[data-slot=input-addon]:has(+[data-slot=button])]:rounded-e-none [&_[data-slot=input-addon]:has(+[data-slot=datefield])]:rounded-e-none [&_[data-slot=input-addon]:has(+[data-slot=datefield])]:border-e-0`,
	{
		variants: {},
		defaultVariants: {},
	}
)

const inputWrapperVariants = cva(
	`has-[:focus-visible]:ring-primary-accent has-[:focus-visible]:border-primary [&_:is([data-slot=input],[data-slot=currency-input])]:text-fg [&_:is([data-slot=input],[data-slot=currency-input])]:placeholder:text-fg-tertiary [&_svg]:text-fg-tertiary has-[[aria-invalid=true]]:border-error has-[[aria-invalid=true]]:ring-error-accent flex items-center gap-1.5 has-[:focus-visible]:ring-2 has-[:focus-visible]:outline-none [&_:is([data-slot=input],[data-slot=currency-input])]:flex [&_:is([data-slot=input],[data-slot=currency-input])]:h-auto [&_:is([data-slot=input],[data-slot=currency-input])]:w-full [&_:is([data-slot=input],[data-slot=currency-input])]:rounded-none [&_:is([data-slot=input],[data-slot=currency-input])]:border-0 [&_:is([data-slot=input],[data-slot=currency-input])]:bg-transparent [&_:is([data-slot=input],[data-slot=currency-input])]:p-0 [&_:is([data-slot=input],[data-slot=currency-input])]:shadow-none [&_:is([data-slot=input],[data-slot=currency-input])]:transition-colors [&_:is([data-slot=input],[data-slot=currency-input])]:outline-none [&_:is([data-slot=input],[data-slot=currency-input])]:focus-visible:ring-0 [&_:is([data-slot=input],[data-slot=currency-input])]:disabled:cursor-not-allowed [&_:is([data-slot=input],[data-slot=currency-input])]:disabled:opacity-50 [&_:is([data-slot=input],[data-slot=currency-input])]:data-focus-within:border-0 [&_:is([data-slot=input],[data-slot=currency-input])]:data-focus-within:ring-0 [&_:is([data-slot=input],[data-slot=currency-input])]:data-focus-within:ring-transparent [&_[data-slot=datefield]]:grow [&_svg]:shrink-0`,
	{
		variants: {
			size: {
				xs: "gap-1.5 [&_svg:not([class*=size-])]:size-3",
				sm: "gap-1.5 [&_svg:not([class*=size-])]:size-4",
				md: "gap-1.5 [&_svg:not([class*=size-])]:size-4",
				lg: "gap-1.5 [&_svg:not([class*=size-])]:size-4",
				xl: "gap-2 [&_svg:not([class*=size-])]:size-5",
				"2xl": "gap-2 [&_svg:not([class*=size-])]:size-5",
			},
			disabled: {
				true: "bg-fill1 has-[:focus-visible]:border-alpha [&_svg]:text-fg-tertiary cursor-not-allowed opacity-60 has-[:focus-visible]:ring-0",
				false: "",
			},
		},
		defaultVariants: {
			size: "md",
			disabled: false,
		},
	}
)

function Input({ className, type, size, ...props }: InputProps) {
	return (
		<input
			data-slot="input"
			type={type}
			className={cn(inputVariants({ size }), className)}
			{...props}
		/>
	)
}

Input.displayName = "Input"

function InputAddon({ className, size, mode, ...props }: InputAddonProps) {
	return (
		<div
			data-slot="input-addon"
			className={cn(inputAddonVariants({ size, mode }), className)}
			{...props}
		/>
	)
}

InputAddon.displayName = "InputAddon"

function InputGroup({ className, ...props }: InputGroupProps) {
	return (
		<div
			data-slot="input-group"
			className={cn(inputGroupVariants(), className)}
			{...props}
		/>
	)
}

InputGroup.displayName = "InputGroup"

function InputWrapper({
	className,
	size,
	disabled,
	...props
}: InputWrapperProps) {
	return (
		<div
			data-slot="input-wrapper"
			className={cn(
				inputVariants({ size }),
				inputWrapperVariants({ size, disabled }),
				className
			)}
			{...props}
		/>
	)
}

InputWrapper.displayName = "InputWrapper"

export {
	Input,
	InputAddon,
	InputGroup,
	InputWrapper,
	inputVariants,
	inputAddonVariants,
}
