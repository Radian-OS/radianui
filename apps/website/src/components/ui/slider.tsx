"use client"

import { cn } from "@/lib/utils"
import { getRadiusClass } from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	SLIDER_RADIUS_PRESETS,
	type SliderSize,
} from "@/registry/component-presets/slider-presets"
import {
	Slider as RealSlider,
	SliderThumb as RealSliderThumb,
	type SliderProps,
	type SliderThumbProps,
} from "@/registry/ui/slider"

export { type SliderProps, type SliderThumbProps }

const TRACK_SIZE_CLASSES: Record<SliderSize, string> = {
	sm: "h-[4px] data-[orientation=vertical]:w-[4px]",
	md: "h-[8px] data-[orientation=vertical]:w-[8px]",
	lg: "h-[12px] data-[orientation=vertical]:w-[12px]",
}

const THUMB_SIZE_CLASSES: Record<SliderSize, string> = {
	sm: "size-[12px]",
	md: "size-[16px]",
	lg: "size-[20px]",
}

export function Slider({ classNames, ...props }: SliderProps) {
	const config = useThemerStore((state) => state.params.components.Slider)
	const radius = config?.radius
		? SLIDER_RADIUS_PRESETS[config.radius]
		: undefined

	return (
		<RealSlider
			{...props}
			classNames={{
				...classNames,
				sliderTrack: cn(
					classNames?.sliderTrack,
					getRadiusClass(radius),
					config?.size && TRACK_SIZE_CLASSES[config.size]
				),
			}}
		/>
	)
}

export function SliderThumb({ className, ...props }: SliderThumbProps) {
	const config = useThemerStore((state) => state.params.components.Slider)
	const radius = config?.radius
		? SLIDER_RADIUS_PRESETS[config.radius]
		: undefined

	return (
		<RealSliderThumb
			{...props}
			className={cn(
				className,
				getRadiusClass(radius),
				config?.size && THUMB_SIZE_CLASSES[config.size]
			)}
		/>
	)
}
