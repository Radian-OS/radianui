"use client"

import { type ReactNode, useId } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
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
	DEFAULT_RADIO_GROUP_CONFIG,
	RADIO_GROUP_SIZES,
	type RadioGroupConfig,
	type RadioGroupSize,
} from "@/registry/component-presets/radio-group-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"

export function updateRadioGroup(updates?: Partial<RadioGroupConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			RadioGroup: updates
				? {
						...DEFAULT_RADIO_GROUP_CONFIG,
						...params.components.RadioGroup,
						...updates,
					}
				: undefined,
		},
	})
}

export const setRadioGroupConfig = updateRadioGroup

function RadioGroupPreview() {
	return (
		<ComponentPreview>
			<RadioGroup
				defaultValue="selected"
				className="flex items-center gap-3"
				aria-label="Radio group preview">
				<RadioGroupItem value="selected" aria-label="Selected option" />
				<RadioGroupItem value="unselected" aria-label="Unselected option" />
			</RadioGroup>
		</ComponentPreview>
	)
}

export function RadioGroupSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const radioGroupConfig = params.components.RadioGroup
	const size = radioGroupConfig?.size ?? DEFAULT_RADIO_GROUP_CONFIG.size
	const sizeId = useId()

	const reset = () => {
		updateRadioGroup()
	}
	const shuffle = () => {
		updateRadioGroup({
			size: RADIO_GROUP_SIZES[
				Math.floor(Math.random() * RADIO_GROUP_SIZES.length)
			].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={sizeId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Default Size
				</Label>
				<Select
					value={size}
					onValueChange={(value) =>
						updateRadioGroup({ size: value as RadioGroupSize })
					}>
					<SelectTrigger
						id={sizeId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{RADIO_GROUP_SIZES.map(({ value }) => (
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
				name="Radio Group"
				preview={<RadioGroupPreview />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Radio Group"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<RadioGroupPreview />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
