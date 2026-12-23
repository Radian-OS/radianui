"use client"

import { type ReactNode, useId, useState } from "react"
import {
	Select as PreviewSelect,
	SelectContent as PreviewSelectContent,
	SelectItem as PreviewSelectItem,
	SelectTrigger as PreviewSelectTrigger,
	SelectValue as PreviewSelectValue,
} from "@/components/ui/select"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/registry/ui/select"
import { Card, CardContent } from "@/registry/ui/card"
import { Label } from "@/registry/ui/label"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	DEFAULT_SELECT_CONFIG,
	SELECT_PADDING_PRESETS,
	SELECT_RADIUS_PRESETS,
	SELECT_SIZES,
	type SelectConfig,
	type SelectPaddingPreset,
	type SelectSize,
} from "@/registry/component-presets/select-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	SELECT_PADDING_PRESETS
) as SelectPaddingPreset[]

export function updateSelect(updates?: Partial<SelectConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Select: updates
				? {
						...DEFAULT_SELECT_CONFIG,
						...params.components.Select,
						...updates,
					}
				: undefined,
		},
	})
}

export const setSelectConfig = updateSelect

function SelectPreview({
	componentConfig,
	onMeasure,
}: {
	componentConfig?: SelectConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && (
					<Select>
						<SelectTrigger
							size={componentConfig?.size}
							className="transition-none">
							<SelectValue placeholder="Select" />
						</SelectTrigger>
					</Select>
				)
			}>
			<PreviewSelect defaultValue="apple">
				<PreviewSelectTrigger className="max-w-52" aria-label="Select preview">
					<PreviewSelectValue placeholder="Select option" />
				</PreviewSelectTrigger>
				<PreviewSelectContent>
					<PreviewSelectItem value="apple">Apple</PreviewSelectItem>
					<PreviewSelectItem value="banana">Banana</PreviewSelectItem>
					<PreviewSelectItem value="orange">Orange</PreviewSelectItem>
				</PreviewSelectContent>
			</PreviewSelect>
		</ComponentPreview>
	)
}

export function SelectSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const selectConfig = params.components.Select
	const size = selectConfig?.size ?? DEFAULT_SELECT_CONFIG.size
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const sizeId = useId()

	const reset = () => {
		updateSelect()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateSelect({
			padding: pickPreset(),
			radius: pickPreset(),
			size: SELECT_SIZES[Math.floor(Math.random() * SELECT_SIZES.length)].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={selectConfig?.radius}
				defaultLabel={
					params.style === "default" || params.controlRadius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => SELECT_RADIUS_PRESETS[preset][size]}
				onValueChange={(radius) => updateSelect({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={selectConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => SELECT_PADDING_PRESETS[preset][size]}
				onValueChange={(padding) => updateSelect({ padding })}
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
						updateSelect({ size: value as SelectSize })
					}>
					<SelectTrigger
						id={sizeId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{SELECT_SIZES.map(({ value }) => (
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
				name="Select"
				preview={
					<SelectPreview
						componentConfig={selectConfig}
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
			name="Select"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<SelectPreview
								componentConfig={selectConfig}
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
