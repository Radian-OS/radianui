"use client"

import { type ReactNode, useId, useState } from "react"
import { AspectRatio } from "@/components/ui/aspect-ratio"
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
	ASPECT_RATIO_PRESETS,
	ASPECT_RATIO_RADIUS_PRESETS,
	DEFAULT_ASPECT_RATIO_CONFIG,
	type AspectRatioConfig,
	type AspectRatioRadiusPreset,
	type AspectRatioValue,
} from "@/registry/component-presets/aspect-ratio-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const RADIUS_PRESETS = Object.keys(
	ASPECT_RATIO_RADIUS_PRESETS
) as AspectRatioRadiusPreset[]

export function updateAspectRatio(updates?: Partial<AspectRatioConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			AspectRatio: updates
				? {
						...DEFAULT_ASPECT_RATIO_CONFIG,
						...params.components.AspectRatio,
						...updates,
					}
				: undefined,
		},
	})
}

export const setAspectRatioConfig = updateAspectRatio

function AspectRatioPreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	const ratioValue = useThemerStore(
		(state) =>
			state.params.components.AspectRatio?.ratio ??
			DEFAULT_ASPECT_RATIO_CONFIG.ratio
	)
	const preset =
		ASPECT_RATIO_PRESETS.find((entry) => entry.value === ratioValue) ??
		ASPECT_RATIO_PRESETS[0]

	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-none transition-none" />
			}>
			<div className="w-36">
				<AspectRatio
					ratio={preset.numeric}
					className="bg-elevation-level2 border-border flex items-center justify-center border">
					<span className="text-fg-secondary text-xs font-medium">
						{preset.label}
					</span>
				</AspectRatio>
			</div>
		</ComponentPreview>
	)
}

export function AspectRatioSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const aspectRatioConfig = params.components.AspectRatio
	const ratio = aspectRatioConfig?.ratio ?? DEFAULT_ASPECT_RATIO_CONFIG.ratio
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const ratioId = useId()

	const reset = () => {
		updateAspectRatio()
	}
	const shuffle = () => {
		updateAspectRatio({
			radius: RADIUS_PRESETS[Math.floor(Math.random() * RADIUS_PRESETS.length)],
			ratio:
				ASPECT_RATIO_PRESETS[
					Math.floor(Math.random() * ASPECT_RATIO_PRESETS.length)
				].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={RADIUS_PRESETS}
				label="Radius"
				value={aspectRatioConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => ASPECT_RATIO_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateAspectRatio({ radius })}
			/>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={ratioId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Default Ratio
				</Label>
				<Select
					value={ratio}
					onValueChange={(value) =>
						updateAspectRatio({ ratio: value as AspectRatioValue })
					}>
					<SelectTrigger
						id={ratioId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{ASPECT_RATIO_PRESETS.map(({ value, label }) => (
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
				name="Aspect Ratio"
				preview={<AspectRatioPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Aspect Ratio"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<AspectRatioPreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
