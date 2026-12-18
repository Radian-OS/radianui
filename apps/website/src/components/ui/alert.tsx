"use client"

import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import {
	ALERT_PADDING_PRESETS,
	ALERT_RADIUS_PRESETS,
} from "@/registry/component-presets/alert-presets"
import {
	Alert as RealAlert,
	AlertContent,
	AlertDescription,
	AlertIcon,
	AlertTitle,
	AlertToolbar,
	alertVariants,
	type AlertContentProps,
	type AlertDescriptionProps,
	type AlertIconProps,
	type AlertProps,
	type AlertTitleProps,
	type AlertToolbarProps,
} from "@/registry/ui/alert"

export {
	AlertContent,
	AlertDescription,
	AlertIcon,
	AlertTitle,
	AlertToolbar,
	alertVariants,
}
export type {
	AlertContentProps,
	AlertDescriptionProps,
	AlertIconProps,
	AlertProps,
	AlertTitleProps,
	AlertToolbarProps,
}

const getRadiusClass = (radius?: number) => {
	if (radius === undefined) return undefined
	if (radius >= 999) return "rounded-full"
	if (radius === 0) return "rounded-none"
	return `rounded-[${radius}px]`
}

const getPaddingClass = (padding?: number) => {
	if (padding === undefined) return undefined
	return `p-[${padding}px]`
}

export function Alert({ variant, className, ...props }: AlertProps) {
	const config = useThemerStore((state) => state.params.components.Alert)
	const radius = config?.radius
		? ALERT_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? ALERT_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealAlert
			{...props}
			variant={variant ?? config?.variant ?? "soft"}
			className={cn(
				getRadiusClass(radius),
				getPaddingClass(padding),
				className
			)}
		/>
	)
}
