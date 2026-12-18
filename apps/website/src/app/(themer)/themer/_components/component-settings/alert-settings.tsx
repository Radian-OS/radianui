"use client"

import { type ReactNode, useState } from "react"
import { CheckCircle2, ChevronLeft, ChevronRight, Info } from "lucide-react"
import {
	Alert,
	AlertContent,
	AlertDescription,
	AlertIcon,
	AlertTitle,
} from "@/components/ui/alert"
import { Alert as RegistryAlert } from "@/registry/ui/alert"
import { Card, CardContent } from "@/registry/ui/card"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	ALERT_PADDING_PRESETS,
	ALERT_RADIUS_PRESETS,
	ALERT_VARIANTS,
	type AlertConfig,
	type AlertPaddingPreset,
	type AlertVariant,
	DEFAULT_ALERT_CONFIG,
} from "@/registry/component-presets/alert-presets"
import { Button as ControlButton, IconButton } from "@/registry/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { useThemerPickerPlacement } from "../themer-picker-placement"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(ALERT_PADDING_PRESETS) as AlertPaddingPreset[]

export function updateAlert(updates?: Partial<AlertConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Alert: updates
				? {
						...DEFAULT_ALERT_CONFIG,
						...params.components.Alert,
						...updates,
					}
				: undefined,
		},
	})
}

export const setAlertConfig = updateAlert

function AlertPreview({
	variant,
	componentConfig,
	onMeasure,
}: {
	variant?: AlertVariant
	componentConfig?: AlertConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && (
					<RegistryAlert
						variant={componentConfig?.variant}
						className="transition-none"
					/>
				)
			}>
			<Alert variant={variant}>
				<AlertIcon>
					<Info className="size-4" />
				</AlertIcon>
				<AlertContent>
					<AlertTitle>Heads up</AlertTitle>
					<AlertDescription>Your theme changes apply live.</AlertDescription>
				</AlertContent>
			</Alert>
		</ComponentPreview>
	)
}

function VariantPicker() {
	const placement = useThemerPickerPlacement("start", 16)
	const [params] = useThemerPreset()
	const [open, setOpen] = useState(false)
	const currentVariant =
		params.components.Alert?.variant ?? DEFAULT_ALERT_CONFIG.variant

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ControlButton
					variant="ghost"
					color="neutral"
					size="xs"
					className="h-7 w-full justify-between px-1 text-xs"
					aria-label="Choose default alert variant">
					<span>Default variant</span>
					<span className="flex items-center gap-1">
						{
							ALERT_VARIANTS.find((entry) => entry.value === currentVariant)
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
						aria-label="Back to alert settings"
						onClick={() => setOpen(false)}>
						<ChevronLeft />
					</IconButton>
					<span className="text-xs">Default variant</span>
				</div>
				<ScrollArea
					type="auto"
					className="h-[min(430px,60dvh,max(7rem,calc(var(--radix-popover-content-available-height)-2.25rem)))]">
					<div className="flex flex-col gap-2 p-2">
						{ALERT_VARIANTS.map(({ value, label }) => (
							<Card
								key={value}
								className="bg-fill1 relative gap-1 rounded-xl border-0 p-1 shadow-none">
								<ControlButton
									variant="ghost"
									color="neutral"
									className="absolute inset-0 z-10 h-full w-full rounded-xl hover:bg-transparent"
									aria-label={`Use ${label} variant`}
									aria-pressed={currentVariant === value}
									onClick={() => updateAlert({ variant: value })}>
									{null}
								</ControlButton>
								<span className="flex items-center justify-between px-1 py-1 text-xs">
									{label}
									{currentVariant === value && (
										<CheckCircle2 className="text-primary size-3.5" />
									)}
								</span>
								<div className="pointer-events-none" inert>
									<AlertPreview variant={value} />
								</div>
							</Card>
						))}
					</div>
				</ScrollArea>
			</PopoverContent>
		</Popover>
	)
}

export function AlertSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const alertConfig = params.components.Alert
	const variant = alertConfig?.variant ?? DEFAULT_ALERT_CONFIG.variant
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updateAlert()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateAlert({
			padding: pickPreset(),
			radius: pickPreset(),
			variant:
				ALERT_VARIANTS[Math.floor(Math.random() * ALERT_VARIANTS.length)].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={alertConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => ALERT_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateAlert({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={alertConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => ALERT_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateAlert({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Alert"
				variant={variant}
				variants={ALERT_VARIANTS}
				onSelectVariant={(value) => updateAlert({ variant: value })}
				renderVariant={(value) => <AlertPreview variant={value} />}
				preview={
					<AlertPreview
						componentConfig={alertConfig}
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
			name="Alert"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<VariantPicker />
						<CardContent className="p-0">
							<AlertPreview
								componentConfig={alertConfig}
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
