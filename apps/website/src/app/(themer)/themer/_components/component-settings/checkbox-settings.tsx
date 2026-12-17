"use client"

import { type ReactNode, useId, useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Checkbox as RegistryCheckbox } from "@/registry/ui/checkbox"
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
	CHECKBOX_RADIUS_PRESETS,
	CHECKBOX_SIZES,
	type CheckboxConfig,
	type CheckboxRadiusPreset,
	type CheckboxSize,
	DEFAULT_CHECKBOX_CONFIG,
} from "@/registry/component-presets/checkbox-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	CHECKBOX_RADIUS_PRESETS
) as CheckboxRadiusPreset[]

export function updateCheckbox(updates?: Partial<CheckboxConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Checkbox: updates
				? {
						...DEFAULT_CHECKBOX_CONFIG,
						...params.components.Checkbox,
						...updates,
					}
				: undefined,
		},
	})
}

export const setCheckboxConfig = updateCheckbox

function CheckboxPreview({
	componentConfig,
	onMeasure,
}: {
	componentConfig?: CheckboxConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && (
					<RegistryCheckbox
						size={componentConfig?.size}
						className="transition-none"
					/>
				)
			}>
			<Checkbox defaultChecked aria-label="Checked checkbox preview" />
			<Checkbox aria-label="Unchecked checkbox preview" />
		</ComponentPreview>
	)
}

export function CheckboxSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const checkboxConfig = params.components.Checkbox
	const size = checkboxConfig?.size ?? DEFAULT_CHECKBOX_CONFIG.size
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const sizeId = useId()

	const reset = () => {
		updateCheckbox()
	}
	const shuffle = () => {
		updateCheckbox({
			radius: PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)],
			size: CHECKBOX_SIZES[Math.floor(Math.random() * CHECKBOX_SIZES.length)]
				.value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={checkboxConfig?.radius}
				defaultLabel={
					params.style === "default" || params.controlRadius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => CHECKBOX_RADIUS_PRESETS[preset][size]}
				onValueChange={(radius) => updateCheckbox({ radius })}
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
						updateCheckbox({ size: value as CheckboxSize })
					}>
					<SelectTrigger
						id={sizeId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{CHECKBOX_SIZES.map(({ value }) => (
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
				name="Checkbox"
				preview={
					<CheckboxPreview
						componentConfig={checkboxConfig}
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
			name="Checkbox"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<CheckboxPreview
								componentConfig={checkboxConfig}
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
