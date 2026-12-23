"use client"

import { type ReactNode, useId, useState } from "react"
import {
	ResizableGroup,
	ResizablePanel,
	ResizableSeparator,
} from "@/components/ui/resizable"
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
	DEFAULT_RESIZABLE_CONFIG,
	RESIZABLE_HANDLE_OPTIONS,
	RESIZABLE_RADIUS_PRESETS,
	type ResizableConfig,
	type ResizableRadiusPreset,
} from "@/registry/component-presets/resizable-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const RADIUS_PRESETS = Object.keys(
	RESIZABLE_RADIUS_PRESETS
) as ResizableRadiusPreset[]

export function updateResizable(updates?: Partial<ResizableConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Resizable: updates
				? {
						...DEFAULT_RESIZABLE_CONFIG,
						...params.components.Resizable,
						...updates,
					}
				: undefined,
		},
	})
}

export const setResizableConfig = updateResizable

function ResizablePreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-lg transition-none" />
			}>
			<ResizableGroup
				orientation="horizontal"
				className="bg-elevation-level1 border-border h-20 w-full rounded-lg border">
				<ResizablePanel defaultSize={50}>
					<div className="text-fg-secondary flex h-full items-center justify-center text-xs font-medium">
						One
					</div>
				</ResizablePanel>
				<ResizableSeparator />
				<ResizablePanel defaultSize={50}>
					<div className="text-fg-secondary flex h-full items-center justify-center text-xs font-medium">
						Two
					</div>
				</ResizablePanel>
			</ResizableGroup>
		</ComponentPreview>
	)
}

export function ResizableSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const resizableConfig = params.components.Resizable
	const withHandle =
		resizableConfig?.withHandle ?? DEFAULT_RESIZABLE_CONFIG.withHandle
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const handleId = useId()

	const reset = () => {
		updateResizable()
	}
	const shuffle = () => {
		updateResizable({
			radius: RADIUS_PRESETS[Math.floor(Math.random() * RADIUS_PRESETS.length)],
			withHandle: Math.random() > 0.5,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={RADIUS_PRESETS}
				label="Radius"
				value={resizableConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => RESIZABLE_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateResizable({ radius })}
			/>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={handleId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Default Handle
				</Label>
				<Select
					value={String(withHandle)}
					onValueChange={(value) =>
						updateResizable({ withHandle: value === "true" })
					}>
					<SelectTrigger
						id={handleId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{RESIZABLE_HANDLE_OPTIONS.map(({ value, label }) => (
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
				name="Resizable"
				preview={<ResizablePreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Resizable"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<ResizablePreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
