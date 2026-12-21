"use client"

import { type ReactNode, useId, useState } from "react"
import { Slider, SliderThumb } from "@/components/ui/slider"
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
	DEFAULT_SLIDER_CONFIG,
	SLIDER_RADIUS_PRESETS,
	SLIDER_SIZES,
	type SliderConfig,
	type SliderRadiusPreset,
	type SliderSize,
} from "@/registry/component-presets/slider-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const RADIUS_PRESETS = Object.keys(
	SLIDER_RADIUS_PRESETS
) as SliderRadiusPreset[]

export function updateSlider(updates?: Partial<SliderConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Slider: updates
				? {
						...DEFAULT_SLIDER_CONFIG,
						...params.components.Slider,
						...updates,
					}
				: undefined,
		},
	})
}

export const setSliderConfig = updateSlider

function SliderPreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-full transition-none" />
			}>
			<div className="w-full px-2">
				<Slider defaultValue={[60]} max={100} step={1}>
					<SliderThumb aria-label="Slider preview thumb" />
				</Slider>
			</div>
		</ComponentPreview>
	)
}

export function SliderSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const sliderConfig = params.components.Slider
	const size = sliderConfig?.size ?? DEFAULT_SLIDER_CONFIG.size
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const sizeId = useId()

	const reset = () => {
		updateSlider()
	}
	const shuffle = () => {
		updateSlider({
			radius: RADIUS_PRESETS[Math.floor(Math.random() * RADIUS_PRESETS.length)],
			size: SLIDER_SIZES[Math.floor(Math.random() * SLIDER_SIZES.length)].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={RADIUS_PRESETS}
				label="Radius"
				value={sliderConfig?.radius}
				defaultLabel="Component default"
				defaultValue={dimensions?.radius}
				presetValue={(preset) => SLIDER_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateSlider({ radius })}
			/>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={sizeId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Default Size
				</Label>
				<Select
					value={size}
					onValueChange={(value) =>
						updateSlider({ size: value as SliderSize })
					}>
					<SelectTrigger
						id={sizeId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{SLIDER_SIZES.map(({ value, label }) => (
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
				name="Slider"
				preview={<SliderPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Slider"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<SliderPreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
