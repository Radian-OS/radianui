"use client"

import { type ReactNode, useId, useState } from "react"
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Switch as RegistrySwitch } from "@/registry/ui/switch"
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
	DEFAULT_SWITCH_CONFIG,
	SWITCH_RADIUS_PRESETS,
	SWITCH_SHAPES,
	SWITCH_SIZES,
	type SwitchConfig,
	type SwitchRadiusPreset,
	type SwitchShape,
	type SwitchSize,
} from "@/registry/component-presets/switch-presets"
import { Button as ControlButton, IconButton } from "@/registry/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { useThemerPickerPlacement } from "../themer-picker-placement"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(SWITCH_RADIUS_PRESETS) as SwitchRadiusPreset[]

export function updateSwitch(updates?: Partial<SwitchConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Switch: updates
				? {
						...DEFAULT_SWITCH_CONFIG,
						...params.components.Switch,
						...updates,
					}
				: undefined,
		},
	})
}

export const setSwitchConfig = updateSwitch

function SwitchPreview({
	shape,
	componentConfig,
	onMeasure,
}: {
	shape?: SwitchShape
	componentConfig?: SwitchConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && (
					<RegistrySwitch
						size={componentConfig?.size}
						shape={componentConfig?.shape}
						className="transition-none"
					/>
				)
			}>
			<Switch
				shape={shape}
				defaultChecked
				aria-label="Checked switch preview"
			/>
			<Switch shape={shape} aria-label="Unchecked switch preview" />
		</ComponentPreview>
	)
}

function ShapePicker() {
	const placement = useThemerPickerPlacement("start", 16)
	const [params] = useThemerPreset()
	const [open, setOpen] = useState(false)
	const currentShape =
		params.components.Switch?.shape ?? DEFAULT_SWITCH_CONFIG.shape

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ControlButton
					variant="ghost"
					color="neutral"
					size="xs"
					className="h-7 w-full justify-between px-1 text-xs"
					aria-label="Choose default switch shape">
					<span>Default variant</span>
					<span className="flex items-center gap-1">
						{SWITCH_SHAPES.find((entry) => entry.value === currentShape)?.label}
						<ChevronRight className="text-fg-tertiary" />
					</span>
				</ControlButton>
			</PopoverTrigger>
			<PopoverContent
				{...placement}
				collisionPadding={12}
				className="bg-bg w-70 max-w-[calc(100vw-1.5rem)] rounded-xl p-0 shadow-lg"
				aria-label="Default variant">
				<div className="border-border flex h-9 items-center gap-1 border-b px-2">
					<IconButton
						size="xs"
						variant="ghost"
						color="neutral"
						aria-label="Back to switch settings"
						onClick={() => setOpen(false)}>
						<ChevronLeft />
					</IconButton>
					<span className="text-xs">Default variant</span>
				</div>
				<ScrollArea
					type="auto"
					className="h-[min(430px,60dvh,max(7rem,calc(var(--radix-popover-content-available-height)-2.25rem)))]">
					<div className="flex flex-col gap-2 p-2">
						{SWITCH_SHAPES.map(({ value, label }) => (
							<Card
								key={value}
								className="bg-fill1 relative gap-1 rounded-xl border-0 p-1 shadow-none">
								<ControlButton
									variant="ghost"
									color="neutral"
									className="absolute inset-0 z-10 h-full w-full rounded-xl hover:bg-transparent"
									aria-label={`Use ${label} variant`}
									aria-pressed={currentShape === value}
									onClick={() =>
										updateSwitch({
											shape: value,
											...(value === "pill" ? { radius: undefined } : {}),
										})
									}>
									{null}
								</ControlButton>
								<span className="flex items-center justify-between px-1 py-1 text-xs">
									{label}
									{currentShape === value && (
										<CheckCircle2 className="text-primary size-3.5" />
									)}
								</span>
								<div className="pointer-events-none" inert>
									<SwitchPreview shape={value} />
								</div>
							</Card>
						))}
					</div>
				</ScrollArea>
			</PopoverContent>
		</Popover>
	)
}

export function SwitchSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const switchConfig = params.components.Switch
	const size = switchConfig?.size ?? DEFAULT_SWITCH_CONFIG.size
	const shape = switchConfig?.shape ?? DEFAULT_SWITCH_CONFIG.shape
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const sizeId = useId()

	const reset = () => {
		updateSwitch()
	}
	const shuffle = () => {
		const nextShape =
			SWITCH_SHAPES[Math.floor(Math.random() * SWITCH_SHAPES.length)].value
		updateSwitch({
			shape: nextShape,
			radius:
				nextShape === "square"
					? PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
					: undefined,
			size: SWITCH_SIZES[Math.floor(Math.random() * SWITCH_SIZES.length)].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={shape === "square" ? switchConfig?.radius : undefined}
				defaultLabel={
					params.style === "default" || params.controlRadius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => SWITCH_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateSwitch({ radius, shape: "square" })}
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
						updateSwitch({ size: value as SwitchSize })
					}>
					<SelectTrigger
						id={sizeId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{SWITCH_SIZES.map(({ value }) => (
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
				name="Switch"
				variant={shape}
				variants={SWITCH_SHAPES}
				onSelectVariant={(value) =>
					updateSwitch({
						shape: value,
						...(value === "pill" ? { radius: undefined } : {}),
					})
				}
				renderVariant={(value) => <SwitchPreview shape={value} />}
				preview={
					<SwitchPreview
						componentConfig={switchConfig}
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
			name="Switch"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<ShapePicker />
						<CardContent className="p-0">
							<SwitchPreview
								componentConfig={switchConfig}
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
