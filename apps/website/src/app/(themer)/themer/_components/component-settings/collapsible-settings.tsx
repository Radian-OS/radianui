"use client"

import { type ReactNode, useState } from "react"
import { ChevronsUpDown } from "lucide-react"
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Button as ControlButton } from "@/registry/ui/button"
import { Card, CardContent } from "@/registry/ui/card"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	COLLAPSIBLE_PADDING_PRESETS,
	COLLAPSIBLE_RADIUS_PRESETS,
	DEFAULT_COLLAPSIBLE_CONFIG,
	type CollapsibleConfig,
	type CollapsiblePaddingPreset,
} from "@/registry/component-presets/collapsible-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	COLLAPSIBLE_PADDING_PRESETS
) as CollapsiblePaddingPreset[]

export function updateCollapsible(updates?: Partial<CollapsibleConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Collapsible: updates
				? {
						...DEFAULT_COLLAPSIBLE_CONFIG,
						...params.components.Collapsible,
						...updates,
					}
				: undefined,
		},
	})
}

export const setCollapsibleConfig = updateCollapsible

function CollapsiblePreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-lg p-3 transition-none" />
			}>
			<Collapsible defaultOpen className="w-full space-y-1.5">
				<div className="flex items-center justify-between gap-2">
					<span className="text-fg text-xs font-medium">Release notes</span>
					<CollapsibleTrigger asChild>
						<ControlButton
							size="xs"
							variant="ghost"
							color="neutral"
							className="h-6 w-6 p-0"
							aria-label="Toggle collapsible preview">
							<ChevronsUpDown className="size-3.5" />
						</ControlButton>
					</CollapsibleTrigger>
				</div>
				<CollapsibleContent className="border-border bg-elevation-level1 rounded-lg border p-3 text-xs">
					<p className="text-fg-secondary">
						Customizable collapsible content panel.
					</p>
				</CollapsibleContent>
			</Collapsible>
		</ComponentPreview>
	)
}

export function CollapsibleSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const collapsibleConfig = params.components.Collapsible
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updateCollapsible()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateCollapsible({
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
				value={collapsibleConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => COLLAPSIBLE_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateCollapsible({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={collapsibleConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => COLLAPSIBLE_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateCollapsible({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Collapsible"
				preview={<CollapsiblePreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Collapsible"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<CollapsiblePreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
