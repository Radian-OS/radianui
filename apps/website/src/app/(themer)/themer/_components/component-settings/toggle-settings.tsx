"use client"

import { type ReactNode, useId, useState } from "react"
import {
	Bold,
	CheckCircle2,
	ChevronLeft,
	ChevronRight,
	Italic,
} from "lucide-react"
import { Toggle } from "@/components/ui/toggle"
import { Toggle as RegistryToggle } from "@/registry/ui/toggle"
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
	DEFAULT_TOGGLE_CONFIG,
	TOGGLE_PADDING_PRESETS,
	TOGGLE_RADIUS_PRESETS,
	TOGGLE_SIZES,
	TOGGLE_VARIANTS,
	type ToggleConfig,
	type TogglePaddingPreset,
	type ToggleSize,
	type ToggleVariant,
} from "@/registry/component-presets/toggle-presets"
import { Button as ControlButton, IconButton } from "@/registry/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { useThemerPickerPlacement } from "../themer-picker-placement"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	TOGGLE_PADDING_PRESETS
) as TogglePaddingPreset[]

export function updateToggle(updates?: Partial<ToggleConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Toggle: updates
				? {
						...DEFAULT_TOGGLE_CONFIG,
						...params.components.Toggle,
						...updates,
					}
				: undefined,
		},
	})
}

export const setToggleConfig = updateToggle

function TogglePreview({
	variant,
	componentConfig,
	onMeasure,
}: {
	variant?: ToggleVariant
	componentConfig?: ToggleConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && (
					<RegistryToggle
						size={componentConfig?.size}
						variant={componentConfig?.variant}
						className="transition-none">
						<Bold />
						Bold
					</RegistryToggle>
				)
			}>
			<Toggle variant={variant} defaultPressed aria-label="Toggle bold">
				<Bold />
				Bold
			</Toggle>
			<Toggle variant={variant} aria-label="Toggle italic">
				<Italic />
				Italic
			</Toggle>
		</ComponentPreview>
	)
}

function VariantPicker() {
	const placement = useThemerPickerPlacement("start", 16)
	const [params] = useThemerPreset()
	const [open, setOpen] = useState(false)
	const currentVariant =
		params.components.Toggle?.variant ?? DEFAULT_TOGGLE_CONFIG.variant

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ControlButton
					variant="ghost"
					color="neutral"
					size="xs"
					className="h-7 w-full justify-between px-1 text-xs"
					aria-label="Choose default toggle variant">
					<span>Default variant</span>
					<span className="flex items-center gap-1">
						{
							TOGGLE_VARIANTS.find((entry) => entry.value === currentVariant)
								?.label
						}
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
						aria-label="Back to toggle settings"
						onClick={() => setOpen(false)}>
						<ChevronLeft />
					</IconButton>
					<span className="text-xs">Default variant</span>
				</div>
				<ScrollArea
					type="auto"
					className="h-[min(430px,60dvh,max(7rem,calc(var(--radix-popover-content-available-height)-2.25rem)))]">
					<div className="flex flex-col gap-2 p-2">
						{TOGGLE_VARIANTS.map(({ value, label }) => (
							<Card
								key={value}
								className="bg-fill1 relative gap-1 rounded-xl border-0 p-1 shadow-none">
								<ControlButton
									variant="ghost"
									color="neutral"
									className="absolute inset-0 z-10 h-full w-full rounded-xl hover:bg-transparent"
									aria-label={`Use ${label} variant`}
									aria-pressed={currentVariant === value}
									onClick={() => updateToggle({ variant: value })}>
									{null}
								</ControlButton>
								<span className="flex items-center justify-between px-1 py-1 text-xs">
									{label}
									{currentVariant === value && (
										<CheckCircle2 className="text-primary size-3.5" />
									)}
								</span>
								<div className="pointer-events-none" inert>
									<TogglePreview variant={value} />
								</div>
							</Card>
						))}
					</div>
				</ScrollArea>
			</PopoverContent>
		</Popover>
	)
}

export function ToggleSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const toggleConfig = params.components.Toggle
	const size = toggleConfig?.size ?? DEFAULT_TOGGLE_CONFIG.size
	const variant = toggleConfig?.variant ?? DEFAULT_TOGGLE_CONFIG.variant
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const sizeId = useId()

	const reset = () => {
		updateToggle()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateToggle({
			padding: pickPreset(),
			radius: pickPreset(),
			size: TOGGLE_SIZES[Math.floor(Math.random() * TOGGLE_SIZES.length)].value,
			variant:
				TOGGLE_VARIANTS[Math.floor(Math.random() * TOGGLE_VARIANTS.length)]
					.value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={toggleConfig?.radius}
				defaultLabel={
					params.style === "default" || params.controlRadius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => TOGGLE_RADIUS_PRESETS[preset][size]}
				onValueChange={(radius) => updateToggle({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={toggleConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => TOGGLE_PADDING_PRESETS[preset][size]}
				onValueChange={(padding) => updateToggle({ padding })}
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
						updateToggle({ size: value as ToggleSize })
					}>
					<SelectTrigger
						id={sizeId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{TOGGLE_SIZES.map(({ value }) => (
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
				name="Toggle"
				variant={variant}
				variants={TOGGLE_VARIANTS}
				onSelectVariant={(value) => updateToggle({ variant: value })}
				renderVariant={(value) => <TogglePreview variant={value} />}
				preview={
					<TogglePreview
						componentConfig={toggleConfig}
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
			name="Toggle"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<VariantPicker />
						<CardContent className="p-0">
							<TogglePreview
								componentConfig={toggleConfig}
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
