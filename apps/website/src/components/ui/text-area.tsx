"use client"

import { cn } from "@/lib/utils"
import {
	getPxClass,
	getPyClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	TEXT_AREA_PADDING_PRESETS,
	TEXT_AREA_PY_PRESETS,
	TEXT_AREA_RADIUS_PRESETS,
} from "@/registry/component-presets/text-area-presets"
import {
	TextArea as RealTextArea,
	type TextAreaProps,
	type UseCharacterLimitOptions,
	useCharacterLimit,
} from "@/registry/ui/text-area"

export { type TextAreaProps, type UseCharacterLimitOptions, useCharacterLimit }

export function TextArea({ className, rounded, ...props }: TextAreaProps) {
	const config = useThemerStore((state) => state.params.components.TextArea)
	const radius = config?.radius
		? TEXT_AREA_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? TEXT_AREA_PADDING_PRESETS[config.padding]
		: undefined
	const py = config?.padding ? TEXT_AREA_PY_PRESETS[config.padding] : undefined

	return (
		<RealTextArea
			{...props}
			rounded={rounded}
			className={cn(
				rounded !== "square" && getRadiusClass(radius),
				getPxClass(px),
				getPyClass(py),
				className
			)}
		/>
	)
}
