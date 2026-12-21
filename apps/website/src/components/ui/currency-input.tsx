"use client"

import { cn } from "@/lib/utils"
import { getPxClass, getRadiusClass } from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	INPUT_PADDING_PRESETS,
	INPUT_RADIUS_PRESETS,
} from "@/registry/component-presets/input-presets"
import {
	CurrencyInput as RealCurrencyInput,
	currencyInputVariants,
	type CurrencyInputProps,
} from "@/registry/ui/currency-input"

export { currencyInputVariants }
export type { CurrencyInputProps }

export function CurrencyInput({
	size,
	className,
	...props
}: CurrencyInputProps) {
	const config = useThemerStore(
		(state) => state.params.components.CurrencyInput
	)
	const effectiveSize = size ?? config?.size ?? "md"
	const radius = config?.radius
		? INPUT_RADIUS_PRESETS[config.radius][effectiveSize]
		: undefined
	const padding = config?.padding
		? INPUT_PADDING_PRESETS[config.padding][effectiveSize]
		: undefined

	return (
		<RealCurrencyInput
			{...props}
			size={effectiveSize}
			className={cn(getRadiusClass(radius), getPxClass(padding), className)}
		/>
	)
}
