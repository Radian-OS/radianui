"use client"

import { cn } from "@/lib/utils"
import { getRadiusClass } from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	ASPECT_RATIO_PRESETS,
	ASPECT_RATIO_RADIUS_PRESETS,
} from "@/registry/component-presets/aspect-ratio-presets"
import {
	AspectRatio as RealAspectRatio,
	type AspectRatioProps,
} from "@/registry/ui/aspect-ratio"

export { type AspectRatioProps }

export function AspectRatio({ ratio, className, ...props }: AspectRatioProps) {
	const config = useThemerStore((state) => state.params.components.AspectRatio)
	const radius = config?.radius
		? ASPECT_RATIO_RADIUS_PRESETS[config.radius]
		: undefined
	const presetRatio = config?.ratio
		? ASPECT_RATIO_PRESETS.find((entry) => entry.value === config.ratio)
				?.numeric
		: undefined

	return (
		<RealAspectRatio
			{...props}
			ratio={ratio ?? presetRatio}
			className={cn(
				className,
				radius !== undefined && "overflow-hidden",
				getRadiusClass(radius)
			)}
		/>
	)
}
