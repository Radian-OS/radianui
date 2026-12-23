"use client"

import * as React from "react"
import * as TogglePrimitive from "@radix-ui/react-toggle"
import { type VariantProps, cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const toggleVariants = cva(
	[
		"group/toggle cursor-pointer inline-flex items-center justify-center whitespace-nowrap font-medium",
		"focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
		"disabled:pointer-events-none disabled:opacity-50",
		"[&_svg]:pointer-events-none [&_svg]:shrink-0",
		"outline-none transition-colors",
		"aria-invalid:ring-error/20 dark:aria-invalid:ring-error/40 aria-invalid:border-error-border",
	].join(" "),
	{
		variants: {
			variant: {
				ghost:
					"cn-toggle-ghost text-fg hover:bg-fill1 focus-visible:ring-border data-[state=on]:bg-fill1 data-[state=on]:text-fg bg-transparent data-[state=on]:border-transparent",
				outline:
					"cn-toggle-outline border-border text-fg hover:bg-fill1-alpha focus-visible:ring-border data-[state=on]:bg-fill1 data-[state=on]:text-fg data-[state=on]:border-fill4 border bg-transparent",
			},
			size: {
				xs: "cn-toggle-size h-7 gap-1 rounded-md px-2 py-1.5 text-[13px] [&>svg]:size-4",
				sm: "cn-toggle-size h-8 gap-1.5 rounded-md px-2.5 py-1.5 text-sm [&>svg]:size-4.5",
				md: "cn-toggle-size h-9 gap-2 rounded-lg px-3 py-2 text-sm [&>svg]:size-5",
				lg: "cn-toggle-size h-10 gap-2 rounded-lg px-3 py-2.5 text-sm [&>svg]:size-5",
				xl: "cn-toggle-size h-11 gap-2 rounded-lg px-3 py-2.5 text-base [&>svg]:size-5",
				"2xl":
					"cn-toggle-size h-12 gap-2 rounded-lg px-4 py-3 text-base [&>svg]:size-6",
			},
		},
		defaultVariants: {
			variant: "outline",
			size: "md",
		},
	}
)

export type ToggleProps = React.ComponentProps<typeof TogglePrimitive.Root> &
	VariantProps<typeof toggleVariants>

function Toggle({
	className,
	variant = "outline",
	size = "md",
	...props
}: ToggleProps) {
	return (
		<TogglePrimitive.Root
			data-slot="toggle"
			className={cn(toggleVariants({ variant, size, className }))}
			{...props}
		/>
	)
}

export { Toggle, toggleVariants }
