"use client"

import { type ReactNode, useId, useState } from "react"
import { Check, Settings, User } from "lucide-react"
import { Card, CardContent } from "@/registry/ui/card"
import { Label } from "@/registry/ui/label"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/registry/ui/select"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	getPaddingClass,
	getPxClass,
	getPyClass,
	getRadiusClass,
} from "@/lib/themer/themer-classes"
import {
	DEFAULT_DROPDOWN_MENU_CONFIG,
	DROPDOWN_MENU_INDICATOR_POSITIONS,
	DROPDOWN_MENU_ITEM_PX_PRESETS,
	DROPDOWN_MENU_ITEM_PY_PRESETS,
	DROPDOWN_MENU_ITEM_RADIUS_PRESETS,
	DROPDOWN_MENU_PADDING_PRESETS,
	DROPDOWN_MENU_RADIUS_PRESETS,
	type DropdownMenuConfig,
	type DropdownMenuIndicatorPosition,
	type DropdownMenuPaddingPreset,
} from "@/registry/component-presets/dropdown-menu-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	DROPDOWN_MENU_PADDING_PRESETS
) as DropdownMenuPaddingPreset[]

export function updateDropdownMenu(
	updates?: Partial<DropdownMenuConfig> | null
) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			DropdownMenu: updates
				? {
						...DEFAULT_DROPDOWN_MENU_CONFIG,
						...params.components.DropdownMenu,
						...updates,
					}
				: undefined,
		},
	})
}

export const setDropdownMenuConfig = updateDropdownMenu

function DropdownMenuPreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	const config = useThemerStore((state) => state.params.components.DropdownMenu)
	const indicatorPosition =
		config?.indicatorPosition ?? DEFAULT_DROPDOWN_MENU_CONFIG.indicatorPosition
	const containerRadius = config?.radius
		? DROPDOWN_MENU_RADIUS_PRESETS[config.radius]
		: undefined
	const itemRadius = config?.radius
		? DROPDOWN_MENU_ITEM_RADIUS_PRESETS[config.radius]
		: undefined
	const containerPadding = config?.padding
		? DROPDOWN_MENU_PADDING_PRESETS[config.padding]
		: undefined
	const itemPx = config?.padding
		? DROPDOWN_MENU_ITEM_PX_PRESETS[config.padding]
		: undefined
	const itemPy = config?.padding
		? DROPDOWN_MENU_ITEM_PY_PRESETS[config.padding]
		: undefined

	const itemClass = cn(
		"text-fg relative flex items-center gap-2 rounded-sm px-2 py-1.5 text-xs select-none",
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
					<User className="text-fg-secondary size-3.5" />
					<span>Profile</span>
				</div>
				<div className={itemClass}>
					<Settings className="text-fg-secondary size-3.5" />
					<span>Settings</span>
				</div>
				<div className="bg-soft-alpha -mx-1.5 my-0.5 h-px" />
				<div
					className={cn(
						"text-fg relative flex items-center gap-2 rounded-sm py-1.5 text-xs select-none",
						indicatorPosition === "left" ? "ps-7 pe-2" : "ps-2 pe-7",
						getRadiusClass(itemRadius),
						getPyClass(itemPy)
					)}>
					<span
						className={cn(
							"absolute flex size-3.5 items-center justify-center",
							indicatorPosition === "left" ? "start-2" : "end-2"
						)}>
						<Check className="text-fg-secondary size-3.5" />
					</span>
					<span>Compact mode</span>
				</div>
			</div>
		</ComponentPreview>
	)
}

export function DropdownMenuSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const dropdownConfig = params.components.DropdownMenu
	const indicatorPosition =
		dropdownConfig?.indicatorPosition ??
		DEFAULT_DROPDOWN_MENU_CONFIG.indicatorPosition
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const indicatorId = useId()

	const reset = () => {
		updateDropdownMenu()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateDropdownMenu({
			padding: pickPreset(),
			radius: pickPreset(),
			indicatorPosition:
				DROPDOWN_MENU_INDICATOR_POSITIONS[
					Math.floor(Math.random() * DROPDOWN_MENU_INDICATOR_POSITIONS.length)
				].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={dropdownConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => DROPDOWN_MENU_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateDropdownMenu({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={dropdownConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => DROPDOWN_MENU_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateDropdownMenu({ padding })}
			/>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={indicatorId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Indicator Position
				</Label>
				<Select
					value={indicatorPosition}
					onValueChange={(value) =>
						updateDropdownMenu({
							indicatorPosition: value as DropdownMenuIndicatorPosition,
						})
					}>
					<SelectTrigger
						id={indicatorId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{DROPDOWN_MENU_INDICATOR_POSITIONS.map(({ value, label }) => (
							<SelectItem
								key={value}
								value={value}
								className={mobile ? "min-h-10" : undefined}>
								{label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Dropdown Menu"
				preview={<DropdownMenuPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Dropdown Menu"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<DropdownMenuPreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
