"use client"

import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import {
	SELECT_PADDING_PRESETS,
	SELECT_RADIUS_PRESETS,
} from "@/registry/component-presets/select-presets"
import {
	Select,
	SelectContent,
	SelectDivider,
	SelectGroup,
	SelectIndicator,
	SelectItem,
	SelectLabel,
	SelectScrollDownButton,
	SelectScrollUpButton,
	SelectTrigger as RealSelectTrigger,
	SelectValue,
	type SelectContentProps,
	type SelectContextType,
	type SelectDividerProps,
	type SelectGroupProps,
	type SelectIndicatorProps,
	type SelectItemProps,
	type SelectLabelProps,
	type SelectProps,
	type SelectScrollDownButtonProps,
	type SelectScrollUpButtonProps,
	type SelectTriggerProps,
	type SelectValueProps,
} from "@/registry/ui/select"

export {
	Select,
	SelectContent,
	SelectDivider,
	SelectGroup,
	SelectIndicator,
	SelectItem,
	SelectLabel,
	SelectScrollDownButton,
	SelectScrollUpButton,
	SelectValue,
}
export type {
	SelectContentProps,
	SelectContextType,
	SelectDividerProps,
	SelectGroupProps,
	SelectIndicatorProps,
	SelectItemProps,
	SelectLabelProps,
	SelectProps,
	SelectScrollDownButtonProps,
	SelectScrollUpButtonProps,
	SelectTriggerProps,
	SelectValueProps,
}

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

export function SelectTrigger({
	size,
	className,
	...props
}: SelectTriggerProps) {
	const config = useThemerStore((state) => state.params.components.Select)
	const effectiveSize = size ?? config?.size ?? "md"
	const radiusPreset = config?.radius
	const paddingPreset = config?.padding

	const radius = radiusPreset
		? SELECT_RADIUS_PRESETS[radiusPreset][effectiveSize]
		: undefined
	const padding = paddingPreset
		? SELECT_PADDING_PRESETS[paddingPreset][effectiveSize]
		: undefined

	return (
		<RealSelectTrigger
			{...props}
			size={effectiveSize}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}
