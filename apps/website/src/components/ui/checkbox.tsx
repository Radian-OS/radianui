"use client"

import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import { CHECKBOX_RADIUS_PRESETS } from "@/registry/component-presets/checkbox-presets"
import {
	Checkbox as RealCheckbox,
	type CheckboxProps,
} from "@/registry/ui/checkbox"

export { checkboxVariants } from "@/registry/ui/checkbox"
export type { CheckboxProps }

const getRadiusClass = (radius?: number) => {
	if (radius === undefined) return undefined
	if (radius >= 999) return "rounded-full"
	if (radius === 0) return "rounded-none"
	return `rounded-[${radius}px]`
}

export function Checkbox({ size, className, ...props }: CheckboxProps) {
	const config = useThemerStore((state) => state.params.components.Checkbox)
	const effectiveSize = size ?? config?.size ?? "sm"
	const radiusPreset = config?.radius

	const radius = radiusPreset
		? CHECKBOX_RADIUS_PRESETS[radiusPreset][effectiveSize]
		: undefined

	return (
		<RealCheckbox
			{...props}
			size={effectiveSize}
			className={cn(getRadiusClass(radius), className)}
		/>
	)
}
