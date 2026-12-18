"use client"

import { type ReactNode, useState } from "react"
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/registry/ui/card"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	ALERT_DIALOG_BACKDROPS,
	ALERT_DIALOG_FOOTER_PADDING_PRESETS,
	ALERT_DIALOG_PADDING_PRESETS,
	ALERT_DIALOG_RADIUS_PRESETS,
	type AlertDialogBackdrop,
	type AlertDialogConfig,
	type AlertDialogPaddingPreset,
	DEFAULT_ALERT_DIALOG_CONFIG,
} from "@/registry/component-presets/alert-dialog-presets"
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
	ALERT_DIALOG_PADDING_PRESETS
) as AlertDialogPaddingPreset[]

export function updateAlertDialog(updates?: Partial<AlertDialogConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			AlertDialog: updates
				? {
						...DEFAULT_ALERT_DIALOG_CONFIG,
						...params.components.AlertDialog,
						...updates,
					}
				: undefined,
		},
	})
}

export const setAlertDialogConfig = updateAlertDialog

function AlertDialogPreview({
	backdrop,
	componentConfig,
	onMeasure,
}: {
	backdrop?: AlertDialogBackdrop
	componentConfig?: AlertDialogConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	const config = useThemerStore((state) => state.params.components.AlertDialog)
	const activeBackdrop =
		backdrop ??
		componentConfig?.backdrop ??
		config?.backdrop ??
		DEFAULT_ALERT_DIALOG_CONFIG.backdrop
	const radius = config?.radius
		? ALERT_DIALOG_RADIUS_PRESETS[config.radius]
		: undefined
	const headerPx = config?.padding
		? ALERT_DIALOG_PADDING_PRESETS[config.padding]
		: undefined
	const footerPx = config?.padding
		? ALERT_DIALOG_FOOTER_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-xl p-5 transition-none" />
			}>
			<div className="relative flex w-full items-center justify-center overflow-hidden rounded-md py-2">
				<div
					aria-hidden="true"
					className={cn(
						"pointer-events-none absolute inset-0 rounded-md",
						activeBackdrop === "overlay" && "bg-black/50",
						activeBackdrop === "blur" && "bg-black/25 backdrop-blur-md",
						activeBackdrop === "transparent" && "bg-transparent"
					)}
				/>
				<div
					style={{
						borderRadius: radius !== undefined ? `${radius}px` : undefined,
					}}
					className="bg-bg border-alpha relative z-10 w-[88%] rounded-xl border shadow-lg shadow-black/5">
					<div
						style={{
							padding:
								headerPx !== undefined
									? `${Math.round(headerPx * 0.6)}px`
									: undefined,
						}}
						className="space-y-0.5 p-3">
						<p className="text-fg text-xs font-medium">Delete project?</p>
						<p className="text-fg-secondary text-[11px] leading-snug">
							This action cannot be undone.
						</p>
					</div>
					<div
						style={{
							padding:
								footerPx !== undefined
									? `${Math.round(footerPx * 0.6)}px`
									: undefined,
						}}
						className="border-soft flex justify-end gap-1.5 border-t p-2.5">
						<Button size="xs" variant="outline" color="neutral">
							Cancel
						</Button>
						<Button size="xs">Delete</Button>
					</div>
				</div>
			</div>
		</ComponentPreview>
	)
}

function BackdropPicker() {
	const placement = useThemerPickerPlacement("start", 16)
	const [params] = useThemerPreset()
	const [open, setOpen] = useState(false)
	const currentBackdrop =
		params.components.AlertDialog?.backdrop ??
		DEFAULT_ALERT_DIALOG_CONFIG.backdrop

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ControlButton
					variant="ghost"
					color="neutral"
					size="xs"
					className="h-7 w-full justify-between px-1 text-xs"
					aria-label="Choose default alert dialog backdrop">
					<span>Default backdrop</span>
					<span className="flex items-center gap-1">
						{
							ALERT_DIALOG_BACKDROPS.find(
								(entry) => entry.value === currentBackdrop
							)?.label
						}
						<ChevronRight className="text-fg-tertiary" />
					</span>
				</ControlButton>
			</PopoverTrigger>
			<PopoverContent
				{...placement}
				collisionPadding={12}
				className="bg-bg w-70 max-w-[calc(100vw-1.5rem)] rounded-xl p-0 shadow-lg"
				aria-label="Default backdrop">
				<div className="border-border flex h-9 items-center gap-1 border-b px-2">
					<IconButton
						size="xs"
						variant="ghost"
						color="neutral"
						aria-label="Back to alert dialog settings"
						onClick={() => setOpen(false)}>
						<ChevronLeft />
					</IconButton>
					<span className="text-xs">Default backdrop</span>
				</div>
				<ScrollArea
					type="auto"
					className="h-[min(430px,60dvh,max(7rem,calc(var(--radix-popover-content-available-height)-2.25rem)))]">
					<div className="flex flex-col gap-2 p-2">
						{ALERT_DIALOG_BACKDROPS.map(({ value, label }) => (
							<Card
								key={value}
								className="bg-fill1 relative gap-1 rounded-xl border-0 p-1 shadow-none">
								<ControlButton
									variant="ghost"
									color="neutral"
									className="absolute inset-0 z-10 h-full w-full rounded-xl hover:bg-transparent"
									aria-label={`Use ${label} backdrop`}
									aria-pressed={currentBackdrop === value}
									onClick={() => updateAlertDialog({ backdrop: value })}>
									{null}
								</ControlButton>
								<span className="flex items-center justify-between px-1 py-1 text-xs">
									{label}
									{currentBackdrop === value && (
										<CheckCircle2 className="text-primary size-3.5" />
									)}
								</span>
								<div className="pointer-events-none" inert>
									<AlertDialogPreview backdrop={value} />
								</div>
							</Card>
						))}
					</div>
				</ScrollArea>
			</PopoverContent>
		</Popover>
	)
}

export function AlertDialogSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const alertDialogConfig = params.components.AlertDialog
	const backdrop =
		alertDialogConfig?.backdrop ?? DEFAULT_ALERT_DIALOG_CONFIG.backdrop
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updateAlertDialog()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateAlertDialog({
			padding: pickPreset(),
			radius: pickPreset(),
			backdrop:
				ALERT_DIALOG_BACKDROPS[
					Math.floor(Math.random() * ALERT_DIALOG_BACKDROPS.length)
				].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={alertDialogConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => ALERT_DIALOG_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateAlertDialog({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={alertDialogConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => ALERT_DIALOG_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateAlertDialog({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Alert Dialog"
				variant={backdrop}
				variants={ALERT_DIALOG_BACKDROPS}
				onSelectVariant={(value) => updateAlertDialog({ backdrop: value })}
				renderVariant={(value) => <AlertDialogPreview backdrop={value} />}
				preview={
					<AlertDialogPreview
						componentConfig={alertDialogConfig}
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
			name="Alert Dialog"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<BackdropPicker />
						<CardContent className="p-0">
							<AlertDialogPreview
								componentConfig={alertDialogConfig}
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
