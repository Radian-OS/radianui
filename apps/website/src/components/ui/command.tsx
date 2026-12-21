"use client"

import { cn } from "@/lib/utils"
import {
	getPxClass,
	getPyClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	COMMAND_ITEM_PY_PRESETS,
	COMMAND_ITEM_RADIUS_PRESETS,
	COMMAND_PADDING_PRESETS,
	COMMAND_RADIUS_PRESETS,
} from "@/registry/component-presets/command-presets"
import {
	Command as RealCommand,
	CommandDialog,
	CommandDivider,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem as RealCommandItem,
	CommandList,
	CommandShortcut,
	type CommandDialogProps,
	type CommandDividerProps,
	type CommandEmptyProps,
	type CommandGroupProps,
	type CommandInputProps,
	type CommandItemProps,
	type CommandListProps,
	type CommandProps,
	type CommandShortcutProps,
} from "@/registry/ui/command"

export {
	CommandDialog,
	CommandDivider,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandList,
	CommandShortcut,
}
export type {
	CommandDialogProps,
	CommandDividerProps,
	CommandEmptyProps,
	CommandGroupProps,
	CommandInputProps,
	CommandItemProps,
	CommandListProps,
	CommandProps,
	CommandShortcutProps,
}

export function Command({ className, ...props }: CommandProps) {
	const radiusPreset = useThemerStore(
		(state) => state.params.components.Command?.radius
	)
	const radius = radiusPreset ? COMMAND_RADIUS_PRESETS[radiusPreset] : undefined

	return (
		<RealCommand {...props} className={cn(getRadiusClass(radius), className)} />
	)
}

export function CommandItem({ className, ...props }: CommandItemProps) {
	const config = useThemerStore((state) => state.params.components.Command)
	const radius = config?.radius
		? COMMAND_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding
		? COMMAND_PADDING_PRESETS[config.padding]
		: undefined
	const py = config?.padding
		? COMMAND_ITEM_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealCommandItem
			{...props}
			className={cn(
				getRadiusClass(radius),
				getPxClass(px),
				getPyClass(py),
				className
			)}
		/>
	)
}
