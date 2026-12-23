"use client"

import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"
import { type VariantProps, cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Context Types
export type SwitchContextType = { permanent?: boolean }
export type SwitchWrapperProps = React.HTMLAttributes<HTMLDivElement> &
	SwitchContextType
export type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> &
	VariantProps<typeof switchVariants> & { thumbClassName?: string }
export type SwitchIndicatorProps = React.HTMLAttributes<HTMLSpanElement> &
	VariantProps<typeof switchIndicatorVariants>

// Context
const SwitchContext = React.createContext<SwitchContextType>({
	permanent: false,
})

// Switch Variants
const switchVariants = cva(
	`peer focus-visible:ring-primary focus-visible:ring-offset-bg bg-fill2-alpha aria-invalid:border-error aria-invalid:ring-error [[data-invalid=true]_&]:border-error [[data-invalid=true]_&]:ring-error relative inline-flex shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border [[data-invalid=true]_&]:border`,
	{
		variants: {
			shape: {
				pill: "rounded-full",
				square: "rounded-md",
			},
			size: {
				sm: "cn-switch-sm h-5 w-8.5",
				md: "cn-switch-md h-6 w-10.5",
				lg: "cn-switch-lg h-8 w-14",
			},
			permanent: {
				true: "bg-fill3",
				false: "cn-switch-toggleable data-[state=checked]:bg-primary",
			},
		},
		defaultVariants: {
			shape: "pill",
			permanent: false,
			size: "md",
		},
	}
)

// Thumb Variants
const switchThumbVariants = cva(
	`pointer-events-none flex items-center justify-center bg-[color-mix(var(--color-primary-fg)_60%,white)] shadow-lg ring-0 transition-transform data-[state=unchecked]:translate-x-[3px] rtl:data-[state=checked]:-translate-x-[calc(100%-3px)] rtl:data-[state=unchecked]:-translate-x-[3px]`,
	{
		variants: {
			shape: {
				pill: "rounded-full",
				square: "rounded-sm",
			},
			size: {
				sm: "cn-switch-thumb-sm size-3.5 data-[state=checked]:translate-x-4",
				md: "cn-switch-thumb-md size-4.5 data-[state=checked]:translate-x-5",
				lg: "cn-switch-thumb-lg size-6 data-[state=checked]:translate-x-7",
			},
		},
		defaultVariants: {
			shape: "pill",
			size: "md",
		},
	}
)

// Indicator Variants (used for styling only)
const switchIndicatorVariants = cva(
	"flex h-full w-full items-center justify-center text-[10px] font-medium transition-all duration-200 select-none",
	{
		variants: {
			state: {
				on: "text-primary",
				off: "text-fg-secondary",
			},
		},
		defaultVariants: {
			state: "off",
		},
	}
)

// Hook
function useSwitch() {
	const context = React.useContext(SwitchContext)
	if (!context) {
		throw new Error("SwitchIndicator must be used within a Switch component")
	}
	return context
}

// Wrapper
function SwitchWrapper({
	className,
	children,
	permanent = false,
	...props
}: SwitchWrapperProps) {
	return (
		<SwitchContext.Provider value={{ permanent: permanent ?? false }}>
			<div
				data-slot="switch-wrapper"
				className={cn("relative inline-flex items-center", className)}
				{...props}>
				{children}
			</div>
		</SwitchContext.Provider>
	)
}

// Switch Root + Thumb (indicator inside)
function Switch({
	className,
	thumbClassName = "",
	shape,
	size,
	children,
	...props
}: SwitchProps) {
	const context = useSwitch()
	const permanent = context?.permanent ?? false

	return (
		<SwitchPrimitive.Root
			data-slot="switch"
			className={cn(switchVariants({ shape, size, permanent }), className)}
			{...props}>
			<SwitchPrimitive.Thumb
				className={cn(switchThumbVariants({ shape, size }), thumbClassName)}>
				{children} {/* Indicator will render here */}
			</SwitchPrimitive.Thumb>
		</SwitchPrimitive.Root>
	)
}

// Indicator (text or icon inside thumb)
function SwitchIndicator({
	className,
	state,
	children,
	...props
}: SwitchIndicatorProps) {
	return (
		<span
			data-slot="switch-indicator"
			data-state={state}
			className={cn(switchIndicatorVariants({ state }), className)}
			{...props}>
			{children}
		</span>
	)
}

// Export
export { Switch, SwitchIndicator, SwitchWrapper }
