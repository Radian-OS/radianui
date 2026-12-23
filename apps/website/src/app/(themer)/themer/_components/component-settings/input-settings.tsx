"use client"

import { type ReactNode, useId, useState } from "react"
import { Input } from "@/components/ui/input"
import { Input as RegistryInput } from "@/registry/ui/input"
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
	INPUT_PADDING_PRESETS,
	INPUT_RADIUS_PRESETS,
	INPUT_SIZES,
	type InputConfig,
	type InputPaddingPreset,
	type InputSize,
	DEFAULT_INPUT_CONFIG,
} from "@/registry/component-presets/input-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(INPUT_PADDING_PRESETS) as InputPaddingPreset[]

export function updateInput(updates?: Partial<InputConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Input: updates
				? {
						...DEFAULT_INPUT_CONFIG,
						...params.components.Input,
						...updates,
					}
				: undefined,
		},
	})
}

export const setInputConfig = updateInput

function InputPreview({
	componentConfig,
	onMeasure,
}: {
	componentConfig?: InputConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && (
					<RegistryInput
						size={componentConfig?.size}
						className="transition-none"
						readOnly
					/>
				)
			}>
			<Input
				placeholder="Email address"
				aria-label="Input preview"
				className="max-w-52"
			/>
		</ComponentPreview>
	)
}

export function InputSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const inputConfig = params.components.Input
	const size = inputConfig?.size ?? DEFAULT_INPUT_CONFIG.size
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const sizeId = useId()

	const reset = () => {
		updateInput()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateInput({
			padding: pickPreset(),
			radius: pickPreset(),
			size: INPUT_SIZES[Math.floor(Math.random() * INPUT_SIZES.length)].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={inputConfig?.radius}
				defaultLabel={
					params.style === "default" || params.controlRadius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => INPUT_RADIUS_PRESETS[preset][size]}
				onValueChange={(radius) => updateInput({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={inputConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => INPUT_PADDING_PRESETS[preset][size]}
				onValueChange={(padding) => updateInput({ padding })}
			/>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={sizeId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Default Size
				</Label>
				<Select
					value={size}
					onValueChange={(value) => updateInput({ size: value as InputSize })}>
					<SelectTrigger
						id={sizeId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{INPUT_SIZES.map(({ value }) => (
							<SelectItem
								key={value}
								value={value}
								className={mobile ? "min-h-10" : undefined}>
								{value}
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
				name="Input"
				preview={
					<InputPreview
						componentConfig={inputConfig}
						onMeasure={setDimensions}
					/>
				}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Input"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<InputPreview
								componentConfig={inputConfig}
								onMeasure={setDimensions}
							/>
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
