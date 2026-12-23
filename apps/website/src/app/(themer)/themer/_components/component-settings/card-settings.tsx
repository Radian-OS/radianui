"use client"

import { type ReactNode, useState } from "react"
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import {
	Card as ControlCard,
	CardContent as ControlCardContent,
} from "@/registry/ui/card"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	CARD_PADDING_PRESETS,
	CARD_RADIUS_PRESETS,
	type CardConfig,
	type CardPaddingPreset,
	DEFAULT_CARD_CONFIG,
} from "@/registry/component-presets/card-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(CARD_PADDING_PRESETS) as CardPaddingPreset[]

export function updateCard(updates?: Partial<CardConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Card: updates
				? {
						...DEFAULT_CARD_CONFIG,
						...params.components.Card,
						...updates,
					}
				: undefined,
		},
	})
}

export const setCardConfig = updateCard

function CardPreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <ControlCard className="px-6 transition-none" />
			}>
			<Card className="w-full gap-2">
				<CardHeader className="gap-1">
					<CardTitle className="text-sm">Card title</CardTitle>
					<CardDescription className="text-xs">
						Card description text.
					</CardDescription>
				</CardHeader>
				<CardContent className="text-fg-secondary text-xs">
					Surface content area.
				</CardContent>
			</Card>
		</ComponentPreview>
	)
}

export function CardSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const cardConfig = params.components.Card
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updateCard()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateCard({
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
				value={cardConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => CARD_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateCard({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={cardConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => CARD_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateCard({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Card"
				preview={<CardPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Card"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<ControlCard className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<ControlCardContent className="p-0">
							<CardPreview onMeasure={setDimensions} />
						</ControlCardContent>
					</ControlCard>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
