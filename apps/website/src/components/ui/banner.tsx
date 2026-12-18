"use client"

import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import {
	BANNER_PADDING_PRESETS,
	BANNER_RADIUS_PRESETS,
} from "@/registry/component-presets/banner-presets"
import {
	Banner as RealBanner,
	BannerContent,
	BannerDescription,
	BannerIcon,
	BannerTitle,
	bannerVariants,
	type BannerContentProps,
	type BannerDescriptionProps,
	type BannerIconProps,
	type BannerProps,
	type BannerTitleProps,
	type BannerToolbarProps,
} from "@/registry/ui/banner"

export {
	BannerContent,
	BannerDescription,
	BannerIcon,
	BannerTitle,
	bannerVariants,
}
export type {
	BannerContentProps,
	BannerDescriptionProps,
	BannerIconProps,
	BannerProps,
	BannerTitleProps,
	BannerToolbarProps,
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

export function Banner({ variant, className, ...props }: BannerProps) {
	const config = useThemerStore((state) => state.params.components.Banner)
	const radius = config?.radius
		? BANNER_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? BANNER_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<RealBanner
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
