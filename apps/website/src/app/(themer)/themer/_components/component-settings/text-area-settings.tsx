"use client"

import { type ReactNode, useState } from "react"
import { TextArea } from "@/components/ui/text-area"
import { Card, CardContent } from "@/registry/ui/card"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	DEFAULT_TEXT_AREA_CONFIG,
	TEXT_AREA_PADDING_PRESETS,
	TEXT_AREA_RADIUS_PRESETS,
	type TextAreaConfig,
	type TextAreaPaddingPreset,
} from "@/registry/component-presets/text-area-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	TEXT_AREA_PADDING_PRESETS
) as TextAreaPaddingPreset[]

export function updateTextArea(updates?: Partial<TextAreaConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			TextArea: updates
				? {
						...DEFAULT_TEXT_AREA_CONFIG,
						...params.components.TextArea,
						...updates,
					}
				: undefined,
		},
	})
}

export const setTextAreaConfig = updateTextArea

function TextAreaPreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-md px-2.5 py-2 transition-none" />
			}>
			<TextArea
				rows={3}
				resizable={false}
				placeholder="Write a message..."
				className="w-full"
			/>
		</ComponentPreview>
	)
}

export function TextAreaSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const textAreaConfig = params.components.TextArea
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updateTextArea()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateTextArea({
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
				value={textAreaConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => TEXT_AREA_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateTextArea({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={textAreaConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => TEXT_AREA_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateTextArea({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Text Area"
				preview={<TextAreaPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Text Area"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<TextAreaPreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
