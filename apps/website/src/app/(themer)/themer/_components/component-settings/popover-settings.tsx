"use client"

import { type ReactNode, useState } from "react"
import { Card, CardContent } from "@/registry/ui/card"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import { getPaddingClass, getRadiusClass } from "@/lib/themer/themer-classes"
import {
	DEFAULT_POPOVER_CONFIG,
	POPOVER_PADDING_PRESETS,
	POPOVER_RADIUS_PRESETS,
	type PopoverConfig,
	type PopoverPaddingPreset,
} from "@/registry/component-presets/popover-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	POPOVER_PADDING_PRESETS
) as PopoverPaddingPreset[]

export function updatePopover(updates?: Partial<PopoverConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Popover: updates
				? {
						...DEFAULT_POPOVER_CONFIG,
						...params.components.Popover,
						...updates,
					}
				: undefined,
		},
	})
}

export const setPopoverConfig = updatePopover

function PopoverPreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	const config = useThemerStore((state) => state.params.components.Popover)
	const radius = config?.radius
		? POPOVER_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? POPOVER_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-md p-4 transition-none" />
			}>
			<div
				className={cn(
					"bg-elevation-level1 text-fg border-border w-full rounded-md border p-4 shadow-md",
					getRadiusClass(radius),
					getPaddingClass(padding)
				)}>
				<p className="text-xs font-semibold">Dimensions</p>
				<p className="text-fg-secondary mt-0.5 text-[11px]">
					Set the dimensions for the layer.
				</p>
			</div>
		</ComponentPreview>
	)
}

export function PopoverSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const popoverConfig = params.components.Popover
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updatePopover()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updatePopover({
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
				value={popoverConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => POPOVER_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updatePopover({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={popoverConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => POPOVER_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updatePopover({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Popover"
				preview={<PopoverPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Popover"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<PopoverPreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
