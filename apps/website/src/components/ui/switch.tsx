"use client"

import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import {
	SWITCH_RADIUS_PRESETS,
	SWITCH_THUMB_RADIUS_PRESETS,
} from "@/registry/component-presets/switch-presets"
import {
	Switch as RealSwitch,
	SwitchIndicator,
	SwitchWrapper,
	type SwitchContextType,
	type SwitchIndicatorProps,
	type SwitchProps,
	type SwitchWrapperProps,
} from "@/registry/ui/switch"

export { SwitchIndicator, SwitchWrapper }
export type {
	SwitchContextType,
	SwitchIndicatorProps,
	SwitchProps,
	SwitchWrapperProps,
}

const getRadiusClass = (radius?: number) => {
	if (radius === undefined) return undefined
	if (radius >= 999) return "rounded-full"
	if (radius === 0) return "rounded-none"
	return `rounded-[${radius}px]`
}

export function Switch({
	size,
	shape,
	className,
	thumbClassName,
	...props
}: SwitchProps) {
	const config = useThemerStore((state) => state.params.components.Switch)
	const effectiveSize = size ?? config?.size ?? "md"
	const effectiveShape = shape ?? config?.shape ?? "pill"
	const radiusPreset = config?.radius

	const trackRadius =
		effectiveShape === "square" && radiusPreset
			? SWITCH_RADIUS_PRESETS[radiusPreset]
			: undefined
	const thumbRadius =
		effectiveShape === "square" && radiusPreset
			? SWITCH_THUMB_RADIUS_PRESETS[radiusPreset]
			: undefined

	return (
		<RealSwitch
			{...props}
			size={effectiveSize}
			shape={effectiveShape}
			className={cn(getRadiusClass(trackRadius), className)}
			thumbClassName={cn(getRadiusClass(thumbRadius), thumbClassName)}
		/>
	)
}
