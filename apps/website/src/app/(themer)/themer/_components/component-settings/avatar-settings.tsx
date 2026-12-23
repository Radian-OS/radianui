"use client"

import { type ReactNode, useId, useState } from "react"
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Avatar as RegistryAvatar } from "@/registry/ui/avatar"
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
	AVATAR_RADIUS_PRESETS,
	AVATAR_ROUNDED_VARIANTS,
	AVATAR_SIZES,
	type AvatarConfig,
	type AvatarRadiusPreset,
	type AvatarRounded,
	type AvatarSize,
	DEFAULT_AVATAR_CONFIG,
} from "@/registry/component-presets/avatar-presets"
import { Button as ControlButton, IconButton } from "@/registry/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { useThemerPickerPlacement } from "../themer-picker-placement"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(AVATAR_RADIUS_PRESETS) as AvatarRadiusPreset[]

const AVATAR_PREVIEW_SRC =
	"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/8.png"

export function updateAvatar(updates?: Partial<AvatarConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Avatar: updates
				? {
						...DEFAULT_AVATAR_CONFIG,
						...params.components.Avatar,
						...updates,
					}
				: undefined,
		},
	})
}

export const setAvatarConfig = updateAvatar

function AvatarPreview({
	rounded,
	componentConfig,
	onMeasure,
}: {
	rounded?: AvatarRounded
	componentConfig?: AvatarConfig
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && (
					<RegistryAvatar
						size={componentConfig?.size}
						rounded={componentConfig?.rounded}
						className="transition-none"
					/>
				)
			}>
			<Avatar rounded={rounded} className="bg-info border-soft border">
				<AvatarImage src={AVATAR_PREVIEW_SRC} alt="Avatar preview" />
				<AvatarFallback>RD</AvatarFallback>
			</Avatar>
			<Avatar rounded={rounded} className="bg-info border-soft border">
				<AvatarFallback>UI</AvatarFallback>
			</Avatar>
		</ComponentPreview>
	)
}

function VariantPicker() {
	const placement = useThemerPickerPlacement("start", 16)
	const [params] = useThemerPreset()
	const [open, setOpen] = useState(false)
	const currentRounded =
		params.components.Avatar?.rounded ?? DEFAULT_AVATAR_CONFIG.rounded

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<ControlButton
					variant="ghost"
					color="neutral"
					size="xs"
					className="h-7 w-full justify-between px-1 text-xs"
					aria-label="Choose default avatar shape">
					<span>Default variant</span>
					<span className="flex items-center gap-1">
						{
							AVATAR_ROUNDED_VARIANTS.find(
								(entry) => entry.value === currentRounded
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
				aria-label="Default variant">
				<div className="border-border flex h-9 items-center gap-1 border-b px-2">
					<IconButton
						size="xs"
						variant="ghost"
						color="neutral"
						aria-label="Back to avatar settings"
						onClick={() => setOpen(false)}>
						<ChevronLeft />
					</IconButton>
					<span className="text-xs">Default variant</span>
				</div>
				<ScrollArea
					type="auto"
					className="h-[min(430px,60dvh,max(7rem,calc(var(--radix-popover-content-available-height)-2.25rem)))]">
					<div className="flex flex-col gap-2 p-2">
						{AVATAR_ROUNDED_VARIANTS.map(({ value, label }) => (
							<Card
								key={value}
								className="bg-fill1 relative gap-1 rounded-xl border-0 p-1 shadow-none">
								<ControlButton
									variant="ghost"
									color="neutral"
									className="absolute inset-0 z-10 h-full w-full rounded-xl hover:bg-transparent"
									aria-label={`Use ${label} variant`}
									aria-pressed={currentRounded === value}
									onClick={() =>
										updateAvatar({
											rounded: value,
											...(value === "circle" ? { radius: undefined } : {}),
										})
									}>
									{null}
								</ControlButton>
								<span className="flex items-center justify-between px-1 py-1 text-xs">
									{label}
									{currentRounded === value && (
										<CheckCircle2 className="text-primary size-3.5" />
									)}
								</span>
								<div className="pointer-events-none" inert>
									<AvatarPreview rounded={value} />
								</div>
							</Card>
						))}
					</div>
				</ScrollArea>
			</PopoverContent>
		</Popover>
	)
}

export function AvatarSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const avatarConfig = params.components.Avatar
	const size = avatarConfig?.size ?? DEFAULT_AVATAR_CONFIG.size
	const rounded = avatarConfig?.rounded ?? DEFAULT_AVATAR_CONFIG.rounded
	const [dimensions, setDimensions] = useState<PreviewDimensions>()
	const sizeId = useId()

	const reset = () => {
		updateAvatar()
	}
	const shuffle = () => {
		const nextRounded =
			AVATAR_ROUNDED_VARIANTS[
				Math.floor(Math.random() * AVATAR_ROUNDED_VARIANTS.length)
			].value
		updateAvatar({
			rounded: nextRounded,
			radius:
				nextRounded === "square"
					? PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
					: undefined,
			size: AVATAR_SIZES[Math.floor(Math.random() * AVATAR_SIZES.length)].value,
		})
	}

	const controls = (
		<div className={cn("flex flex-col", mobile ? "gap-1.5" : "gap-4")}>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Radius"
				value={rounded === "square" ? avatarConfig?.radius : undefined}
				defaultLabel={
					params.style === "default" || params.controlRadius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => AVATAR_RADIUS_PRESETS[preset][size]}
				onValueChange={(radius) => updateAvatar({ radius, rounded: "square" })}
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
						updateAvatar({ size: value as AvatarSize })
					}>
					<SelectTrigger
						id={sizeId}
						size={mobile ? "md" : "sm"}
						className="text-[13px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{AVATAR_SIZES.map(({ value }) => (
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
				name="Avatar"
				variant={rounded}
				variants={AVATAR_ROUNDED_VARIANTS}
				onSelectVariant={(value) =>
					updateAvatar({
						rounded: value,
						...(value === "circle" ? { radius: undefined } : {}),
					})
				}
				renderVariant={(value) => <AvatarPreview rounded={value} />}
				preview={
					<AvatarPreview
						componentConfig={avatarConfig}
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
			name="Avatar"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<VariantPicker />
						<CardContent className="p-0">
							<AvatarPreview
								componentConfig={avatarConfig}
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
