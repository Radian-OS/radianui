"use client"

import { useThemerStore } from "@/lib/themer-store"
import {
	Spinner as RealSpinner,
	type SpinnerProps,
	type SpinnerVariants,
} from "@/registry/ui/spinner"

export type { SpinnerProps, SpinnerVariants }

export function Spinner({ size, variant, ...props }: SpinnerProps) {
	const config = useThemerStore((state) => state.params.components.Spinner)

	return (
		<RealSpinner
			{...props}
			size={size ?? config?.size}
			variant={variant ?? config?.variant}
		/>
	)
}
