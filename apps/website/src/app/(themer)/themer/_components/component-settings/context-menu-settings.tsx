"use client"

import { type ReactNode, useState } from "react"
import { Copy, Files, Trash2 } from "lucide-react"
import { Card, CardContent } from "@/registry/ui/card"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	getPaddingClass,
	getPxClass,
	getPyClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
import {
	CONTEXT_MENU_ITEM_PX_PRESETS,
	CONTEXT_MENU_ITEM_PY_PRESETS,
	CONTEXT_MENU_ITEM_RADIUS_PRESETS,
	CONTEXT_MENU_PADDING_PRESETS,
	CONTEXT_MENU_RADIUS_PRESETS,
	type ContextMenuConfig,
	type ContextMenuPaddingPreset,
	DEFAULT_CONTEXT_MENU_CONFIG,
} from "@/registry/component-presets/context-menu-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	CONTEXT_MENU_PADDING_PRESETS
) as ContextMenuPaddingPreset[]

export function updateContextMenu(updates?: Partial<ContextMenuConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			ContextMenu: updates
				? {
						...DEFAULT_CONTEXT_MENU_CONFIG,
						...params.components.ContextMenu,
						...updates,
					}
				: undefined,
		},
	})
}

export const setContextMenuConfig = updateContextMenu

function ContextMenuPreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	const config = useThemerStore((state) => state.params.components.ContextMenu)
	const containerRadius = config?.radius
		? CONTEXT_MENU_RADIUS_PRESETS[config.radius]
		: undefined
	const itemRadius = config?.radius
		? CONTEXT_MENU_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const containerPadding = config?.padding
		? CONTEXT_MENU_PADDING_PRESETS[config.padding]
		: undefined
	const itemPx = config?.padding
		? CONTEXT_MENU_ITEM_PX_PRESETS[config.padding]
		: undefined
	const itemPy = config?.padding
		? CONTEXT_MENU_ITEM_PY_PRESETS[config.padding]
		: undefined

	const itemClass = cn(
		"text-fg flex items-center gap-2 rounded-sm px-2 py-1.5 text-xs select-none",
		getRadiusClass(itemRadius),
		getPxClass(itemPx),
		getPyClass(itemPy)
	)

	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-lg p-1.5 transition-none" />
			}>
			<div
				className={cn(
					"bg-elevation-level2 border-border flex w-44 flex-col gap-0.5 rounded-lg border p-1.5 drop-shadow-xs",
					getRadiusClass(containerRadius),
					getPaddingClass(containerPadding)
				)}>
				<div className={cn(itemClass, "bg-fill1-alpha")}>
					<Copy className="text-fg-secondary size-3.5" />
					<span>Copy</span>
					<span className="text-fg-secondary ml-auto text-[10px]">⌘C</span>
				</div>
				<div className={itemClass}>
					<Files className="text-fg-secondary size-3.5" />
					<span>Duplicate</span>
				</div>
				<div className="bg-soft-alpha -mx-1.5 my-0.5 h-px" />
				<div className={cn(itemClass, "text-error")}>
					<Trash2 className="text-error size-3.5" />
					<span>Delete</span>
				</div>
			</div>
		</ComponentPreview>
	)
}

export function ContextMenuSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const contextMenuConfig = params.components.ContextMenu
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updateContextMenu()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateContextMenu({
			padding: pickPreset(),
			radius: pickPreset(),
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={contextMenuConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => CONTEXT_MENU_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateContextMenu({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={contextMenuConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => CONTEXT_MENU_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateContextMenu({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Context Menu"
				preview={<ContextMenuPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Context Menu"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<ContextMenuPreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
