"use client"

import { type ReactNode, useId, useState } from "react"
import { CheckCircle2, ChevronLeft, ChevronRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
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
	DEFAULT_DIALOG_CONFIG,
	DIALOG_BACKDROPS,
	DIALOG_CLOSE_BUTTONS,
	DIALOG_PADDING_PRESETS,
	DIALOG_RADIUS_PRESETS,
	type DialogBackdrop,
	type DialogCloseButton,
	type DialogConfig,
	type DialogPaddingPreset,
} from "@/registry/component-presets/dialog-presets"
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
	DIALOG_PADDING_PRESETS
) as DialogPaddingPreset[]

export function updateDialog(updates?: Partial<DialogConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Dialog: updates
				? {
						...DEFAULT_DIALOG_CONFIG,
						...params.components.Dialog,
						...updates,
					}
				: undefined,
		},
	})
}

export const setDialogConfig = updateDialog

function DialogPreview({
	backdrop,
	componentConfig,
	onMeasure,
}: {
	backdrop?: DialogBackdrop
	componentConfig?: DialogConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	const config = useThemerStore((state) => state.params.components.Dialog)
	const activeBackdrop =
		backdrop ??
		componentConfig?.backdrop ??
		config?.backdrop ??
		DEFAULT_DIALOG_CONFIG.backdrop
	const closeButton =
		componentConfig?.closeButton ??
		config?.closeButton ??
		DEFAULT_DIALOG_CONFIG.closeButton
	const radius = config?.radius
		? DIALOG_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? DIALOG_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-2xl p-4 transition-none" />
			}>
			<div className="relative flex w-full items-center justify-center overflow-hidden rounded-md py-2">
				<div
					aria-hidden="true"
					className={cn(
						"pointer-events-none absolute inset-0 rounded-md",
						activeBackdrop === "blackOverlay" && "bg-black/50",
						activeBackdrop === "whiteOverlay" && "bg-white/50",
						activeBackdrop === "blur" && "bg-black/15 backdrop-blur-sm",
						activeBackdrop === "transparent" && "bg-transparent"
					)}
				/>
				<div
					style={{
						borderRadius: radius !== undefined ? `${radius}px` : undefined,
						padding:
							padding !== undefined
								? `${Math.round(padding * 0.65)}px`
								: undefined,
					}}
					className="group bg-bg border-alpha relative z-10 flex w-[88%] flex-col gap-2.5 rounded-2xl border p-3 shadow-lg">
					{closeButton !== "hidden" && (
						<span
							aria-hidden="true"
							className={cn(
								"text-fg-tertiary absolute top-2 right-2 inline-flex size-5 items-center justify-center rounded-md",
								closeButton === "hover" &&
									"opacity-40 transition-opacity group-hover:opacity-100"
							)}>
							<X className="size-3.5" />
						</span>
					)}
					<div className="space-y-0.5 pr-4">
						<p className="text-fg text-xs font-semibold">Edit profile</p>
						<p className="text-fg-secondary text-[11px] leading-snug">
							Update your display name and details.
						</p>
					</div>
					<div className="flex justify-end gap-1.5">
						<Button size="xs" variant="outline" color="neutral">
							Cancel
						</Button>
						<Button size="xs">Save</Button>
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
		params.components.Dialog?.backdrop ?? DEFAULT_DIALOG_CONFIG.backdrop

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ControlButton
					variant="ghost"
					color="neutral"
					size="xs"
					className="h-7 w-full justify-between px-1 text-xs"
					aria-label="Choose default dialog backdrop">
					<span>Default backdrop</span>
					<span className="flex items-center gap-1">
						{
							DIALOG_BACKDROPS.find((entry) => entry.value === currentBackdrop)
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
				aria-label="Default backdrop">
				<div className="border-border flex h-9 items-center gap-1 border-b px-2">
					<IconButton
						size="xs"
						variant="ghost"
						color="neutral"
						aria-label="Back to dialog settings"
						onClick={() => setOpen(false)}>
						<ChevronLeft />
					</IconButton>
					<span className="text-xs">Default backdrop</span>
				</div>
				<ScrollArea
					type="auto"
					className="h-[min(430px,60dvh,max(7rem,calc(var(--radix-popover-content-available-height)-2.25rem)))]">
					<div className="flex flex-col gap-2 p-2">
						{DIALOG_BACKDROPS.map(({ value, label }) => (
							<Card
								key={value}
								className="bg-fill1 relative gap-1 rounded-xl border-0 p-1 shadow-none">
								<ControlButton
									variant="ghost"
									color="neutral"
									className="absolute inset-0 z-10 h-full w-full rounded-xl hover:bg-transparent"
									aria-label={`Use ${label} backdrop`}
									aria-pressed={currentBackdrop === value}
									onClick={() => updateDialog({ backdrop: value })}>
									{null}
								</ControlButton>
								<span className="flex items-center justify-between px-1 py-1 text-xs">
									{label}
									{currentBackdrop === value && (
										<CheckCircle2 className="text-primary size-3.5" />
									)}
								</span>
								<div className="pointer-events-none" inert>
									<DialogPreview backdrop={value} />
								</div>
							</Card>
						))}
					</div>
				</ScrollArea>
			</PopoverContent>
		</Popover>
	)
}

export function DialogSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const dialogConfig = params.components.Dialog
	const backdrop = dialogConfig?.backdrop ?? DEFAULT_DIALOG_CONFIG.backdrop
	const closeButton =
		dialogConfig?.closeButton ?? DEFAULT_DIALOG_CONFIG.closeButton
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const closeButtonId = useId()

	const reset = () => {
		updateDialog()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateDialog({
			padding: pickPreset(),
			radius: pickPreset(),
			backdrop:
				DIALOG_BACKDROPS[Math.floor(Math.random() * DIALOG_BACKDROPS.length)]
					.value,
			closeButton:
				DIALOG_CLOSE_BUTTONS[
					Math.floor(Math.random() * DIALOG_CLOSE_BUTTONS.length)
				].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={dialogConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => DIALOG_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateDialog({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={dialogConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => DIALOG_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateDialog({ padding })}
			/>
			<div className={cn("flex flex-col gap-1.5", mobile && "px-1 py-1.5")}>
				<Label
					htmlFor={closeButtonId}
					className="text-fg-secondary text-[13px] leading-4 font-normal">
					Close Button
				</Label>
				<Select
					value={closeButton}
					onValueChange={(value) =>
						updateDialog({ closeButton: value as DialogCloseButton })
					}>
					<SelectTrigger
						id={closeButtonId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{DIALOG_CLOSE_BUTTONS.map(({ value, label }) => (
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
				name="Dialog"
				variant={backdrop}
				variants={DIALOG_BACKDROPS}
				onSelectVariant={(value) => updateDialog({ backdrop: value })}
				renderVariant={(value) => <DialogPreview backdrop={value} />}
				preview={
					<DialogPreview
						componentConfig={dialogConfig}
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
			name="Dialog"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<BackdropPicker />
						<CardContent className="p-0">
							<DialogPreview
								componentConfig={dialogConfig}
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
