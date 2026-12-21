"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
	getPxClass,
	getPyClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
import { useThemerStore } from "@/lib/themer-store"
import {
	TABS_PADDING_PRESETS,
	TABS_RADIUS_PRESETS,
	TABS_TRIGGER_PY_PRESETS,
	TABS_TRIGGER_RADIUS_PRESETS,
} from "@/registry/component-presets/tabs-presets"
import {
	Tabs,
	TabsContent,
	TabsList as RealTabsList,
	TabsTrigger as RealTabsTrigger,
	type TabsContentProps,
	type TabsListContextType,
	type TabsListProps,
	type TabsListWidth,
	type TabsProps,
	type TabsTriggerProps,
	type TabsVariant,
} from "@/registry/ui/tabs"

export {
	Tabs,
	TabsContent,
	type TabsContentProps,
	type TabsListContextType,
	type TabsListProps,
	type TabsListWidth,
	type TabsProps,
	type TabsTriggerProps,
	type TabsVariant,
}

const ThemedTabsVariantContext = React.createContext<TabsVariant>("default")

const GHOST_ACTIVE_RADIUS_CLASSES: Record<number, string> = {
	0: "data-[state=active]:rounded-none",
	4: "data-[state=active]:rounded-[4px]",
	8: "data-[state=active]:rounded-[8px]",
	12: "data-[state=active]:rounded-[12px]",
	999: "data-[state=active]:rounded-full",
}

export function TabsList({
	className,
	variant,
	children,
	...props
}: TabsListProps) {
	const config = useThemerStore((state) => state.params.components.Tabs)
	const effectiveVariant = variant ?? config?.variant ?? "default"
	const listRadius = config?.radius
		? TABS_RADIUS_PRESETS[config.radius]
		: undefined

	return (
		<ThemedTabsVariantContext.Provider value={effectiveVariant}>
			<RealTabsList
				{...props}
				variant={effectiveVariant}
				className={cn(
					effectiveVariant === "default" && getRadiusClass(listRadius),
					className
				)}>
				{children}
			</RealTabsList>
		</ThemedTabsVariantContext.Provider>
	)
}

export function TabsTrigger({ className, ...props }: TabsTriggerProps) {
	const config = useThemerStore((state) => state.params.components.Tabs)
	const variant = React.useContext(ThemedTabsVariantContext)
	const listRadius = config?.radius
		? TABS_RADIUS_PRESETS[config.radius]
		: undefined
	const triggerRadius = config?.radius
		? TABS_TRIGGER_RADIUS_PRESETS[config.radius]
		: undefined
	const px = config?.padding ? TABS_PADDING_PRESETS[config.padding] : undefined
	const py = config?.padding
		? TABS_TRIGGER_PY_PRESETS[config.padding]
		: undefined

	return (
		<RealTabsTrigger
			{...props}
			className={cn(
				variant === "default" && getRadiusClass(triggerRadius),
				variant === "ghost" &&
					listRadius !== undefined &&
					GHOST_ACTIVE_RADIUS_CLASSES[listRadius],
				variant !== "open" && getPxClass(px),
				getPyClass(py),
				className
			)}
		/>
	)
}
