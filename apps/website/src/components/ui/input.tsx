"use client"

import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import {
	INPUT_PADDING_PRESETS,
	INPUT_RADIUS_PRESETS,
} from "@/registry/component-presets/input-presets"
import {
	Input as RealInput,
	InputAddon as RealInputAddon,
	InputWrapper as RealInputWrapper,
	InputGroup,
	inputVariants,
	inputAddonVariants,
	type InputProps,
	type InputAddonProps,
	type InputGroupProps,
	type InputWrapperProps,
} from "@/registry/ui/input"

export { InputGroup, inputVariants, inputAddonVariants }
export type { InputProps, InputAddonProps, InputGroupProps, InputWrapperProps }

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

export function Input({ size, className, ...props }: InputProps) {
	const config = useThemerStore((state) => state.params.components.Input)
	const effectiveSize = size ?? config?.size ?? "md"
	const radiusPreset = config?.radius
	const paddingPreset = config?.padding

	const radius = radiusPreset
		? INPUT_RADIUS_PRESETS[radiusPreset][effectiveSize]
		: undefined
	const padding = paddingPreset
		? INPUT_PADDING_PRESETS[paddingPreset][effectiveSize]
		: undefined

	return (
		<RealInput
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

export function InputAddon({
	size,
	mode,
	className,
	...props
}: InputAddonProps) {
	const config = useThemerStore((state) => state.params.components.Input)
	const effectiveSize = size ?? config?.size ?? "md"
	const radiusPreset = config?.radius
	const paddingPreset = config?.padding

	const radius = radiusPreset
		? INPUT_RADIUS_PRESETS[radiusPreset][effectiveSize]
		: undefined
	const padding =
		mode !== "icon" && paddingPreset
			? INPUT_PADDING_PRESETS[paddingPreset][effectiveSize]
			: undefined

	return (
		<RealInputAddon
			{...props}
			size={effectiveSize}
			mode={mode}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}

export function InputWrapper({ size, className, ...props }: InputWrapperProps) {
	const config = useThemerStore((state) => state.params.components.Input)
	const effectiveSize = size ?? config?.size ?? "md"
	const radiusPreset = config?.radius
	const paddingPreset = config?.padding

	const radius = radiusPreset
		? INPUT_RADIUS_PRESETS[radiusPreset][effectiveSize]
		: undefined
	const padding = paddingPreset
		? INPUT_PADDING_PRESETS[paddingPreset][effectiveSize]
		: undefined

	return (
		<RealInputWrapper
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
