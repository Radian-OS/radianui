"use client"

import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import {
	TOGGLE_PADDING_PRESETS,
	TOGGLE_RADIUS_PRESETS,
} from "@/registry/component-presets/toggle-presets"
import {
	Toggle as RealToggle,
	toggleVariants,
	type ToggleProps,
} from "@/registry/ui/toggle"

export { toggleVariants }
export type { ToggleProps }

const getRadiusClass = (radius?: number) => {
	if (radius === undefined) return undefined
	if (radius >= 999) return "rounded-full"
	if (radius === 0) return "rounded-none"
	return `rounded-[${radius}px]`
}

const getPaddingClass = (padding?: number) => {
	if (padding === undefined) return undefined
	return `px-[${padding}px]`
}

export function Toggle({ size, variant, className, ...props }: ToggleProps) {
	const config = useThemerStore((state) => state.params.components.Toggle)
	const effectiveSize = size ?? config?.size ?? "md"
	const radiusPreset = config?.radius
	const paddingPreset = config?.padding

	const radius = radiusPreset
		? TOGGLE_RADIUS_PRESETS[radiusPreset][effectiveSize]
		: undefined
	const padding = paddingPreset
		? TOGGLE_PADDING_PRESETS[paddingPreset][effectiveSize]
		: undefined

	return (
		<RealToggle
			{...props}
			size={effectiveSize}
			variant={variant ?? config?.variant ?? "outline"}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}
