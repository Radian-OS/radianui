"use client"

import { type ReactNode, useId, useState } from "react"
import { CurrencyInput } from "@/components/ui/currency-input"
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
	DEFAULT_INPUT_CONFIG,
	INPUT_PADDING_PRESETS,
	INPUT_RADIUS_PRESETS,
	INPUT_SIZES,
	type InputConfig,
	type InputPaddingPreset,
	type InputSize,
} from "@/registry/component-presets/input-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(INPUT_PADDING_PRESETS) as InputPaddingPreset[]

export function updateCurrencyInput(updates?: Partial<InputConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			CurrencyInput: updates
				? {
						...DEFAULT_INPUT_CONFIG,
						...params.components.CurrencyInput,
						...updates,
					}
				: undefined,
		},
	})
}

export const setCurrencyInputConfig = updateCurrencyInput

function CurrencyInputPreview({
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
			<CurrencyInput
				prefix="$"
				defaultValue="1000"
				placeholder="$0.00"
				aria-label="Currency input preview"
				className="max-w-52"
			/>
		</ComponentPreview>
	)
}

export function CurrencyInputSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const currencyConfig = params.components.CurrencyInput
	const size = currencyConfig?.size ?? DEFAULT_INPUT_CONFIG.size
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const sizeId = useId()

	const reset = () => {
		updateCurrencyInput()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateCurrencyInput({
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
				value={currencyConfig?.radius}
				defaultLabel={
					params.style === "default" || params.controlRadius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => INPUT_RADIUS_PRESETS[preset][size]}
				onValueChange={(radius) => updateCurrencyInput({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={currencyConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => INPUT_PADDING_PRESETS[preset][size]}
				onValueChange={(padding) => updateCurrencyInput({ padding })}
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
						updateCurrencyInput({ size: value as InputSize })
					}>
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
				name="Currency Input"
				preview={
					<CurrencyInputPreview
						componentConfig={currencyConfig}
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
			name="Currency Input"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<CurrencyInputPreview
								componentConfig={currencyConfig}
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
