"use client"

import { cn } from "@/lib/utils"
import { getRadiusClass } from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	RESIZABLE_HANDLE_RADIUS_PRESETS,
	RESIZABLE_RADIUS_PRESETS,
} from "@/registry/component-presets/resizable-presets"
import {
	ResizableGroup as RealResizableGroup,
	ResizablePanel,
	ResizableSeparator as RealResizableSeparator,
	type ResizablePanelGroupProps,
	type ResizablePanelProps,
	type ResizableSeparatorProps,
} from "@/registry/ui/resizable"

export {
	ResizablePanel,
	type ResizablePanelGroupProps,
	type ResizablePanelProps,
	type ResizableSeparatorProps,
}

const HANDLE_RADIUS_CLASSES: Record<number, string> = {
	0: "[&>div]:rounded-none",
	2: "[&>div]:rounded-[2px]",
	4: "[&>div]:rounded-[4px]",
	6: "[&>div]:rounded-[6px]",
	999: "[&>div]:rounded-full",
}

export function ResizableGroup({
	className,
	...props
}: ResizablePanelGroupProps) {
	const radiusPreset = useThemerStore(
		(state) => state.params.components.Resizable?.radius
	)
	const radius = radiusPreset
		? RESIZABLE_RADIUS_PRESETS[radiusPreset]
		: undefined

	return (
		<RealResizableGroup
			{...props}
			className={cn(
				className,
				radius !== undefined && "overflow-hidden",
				getRadiusClass(radius)
			)}
		/>
	)
}

export function ResizableSeparator({
	withHandle,
	className,
	...props
}: ResizableSeparatorProps) {
	const config = useThemerStore((state) => state.params.components.Resizable)
	const handleRadius = config?.radius
		? RESIZABLE_HANDLE_RADIUS_PRESETS[config.radius]
		: undefined

	return (
		<RealResizableSeparator
			{...props}
			withHandle={withHandle ?? config?.withHandle}
			className={cn(
				className,
				handleRadius !== undefined && HANDLE_RADIUS_CLASSES[handleRadius]
			)}
		/>
	)
}
