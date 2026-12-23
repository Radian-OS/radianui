"use client"

import { cn } from "@/lib/utils"
import { useThemerStore } from "@/lib/themer-store"
import { AVATAR_RADIUS_PRESETS } from "@/registry/component-presets/avatar-presets"
import { Avatar as RealAvatar, type AvatarProps } from "@/registry/ui/avatar"

export {
	AvatarImage,
	AvatarFallback,
	AvatarIndicator,
	AvatarStatus,
	avatarStatusVariants,
	avatarVariants,
	avatarFallbackVariants,
} from "@/registry/ui/avatar"
export type {
	AvatarProps,
	AvatarImageProps,
	AvatarFallbackProps,
	AvatarIndicatorProps,
	AvatarStatusProps,
	AvatarContextValue,
} from "@/registry/ui/avatar"

const getRadiusClass = (radius?: number) => {
	if (radius === undefined) return undefined
	if (radius >= 999) return "rounded-full"
	if (radius === 0) return "rounded-none"
	return `rounded-[${radius}px]`
}

export function Avatar({ size, rounded, className, ...props }: AvatarProps) {
	const config = useThemerStore((state) => state.params.components.Avatar)
	const effectiveSize = size ?? config?.size ?? "lg"
	const effectiveRounded = rounded ?? config?.rounded ?? "circle"
	const radiusPreset = config?.radius

	const radius =
		effectiveRounded === "square" && radiusPreset
			? AVATAR_RADIUS_PRESETS[radiusPreset][effectiveSize]
			: undefined

	return (
		<RealAvatar
			{...props}
			size={effectiveSize}
			rounded={effectiveRounded}
			className={cn(getRadiusClass(radius), className)}
		/>
	)
}
