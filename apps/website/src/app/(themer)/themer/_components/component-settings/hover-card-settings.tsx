"use client"

import { type ReactNode, useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/registry/ui/card"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import { getPaddingClass, getRadiusClass } from "@/lib/themer/themer-classes"
import {
	DEFAULT_HOVER_CARD_CONFIG,
	HOVER_CARD_PADDING_PRESETS,
	HOVER_CARD_RADIUS_PRESETS,
	type HoverCardConfig,
	type HoverCardPaddingPreset,
} from "@/registry/component-presets/hover-card-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	HOVER_CARD_PADDING_PRESETS
) as HoverCardPaddingPreset[]

const AVATAR_PREVIEW_SRC =
	"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/8.png"

export function updateHoverCard(updates?: Partial<HoverCardConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			HoverCard: updates
				? {
						...DEFAULT_HOVER_CARD_CONFIG,
						...params.components.HoverCard,
						...updates,
					}
				: undefined,
		},
	})
}

export const setHoverCardConfig = updateHoverCard

function HoverCardPreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	const config = useThemerStore((state) => state.params.components.HoverCard)
	const radius = config?.radius
		? HOVER_CARD_RADIUS_PRESETS[config.radius]
		: undefined
	const padding = config?.padding
		? HOVER_CARD_PADDING_PRESETS[config.padding]
		: undefined

	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-lg p-4 transition-none" />
			}>
			<div
				className={cn(
					"bg-bg text-fg border-soft w-full rounded-lg border p-4 shadow-md",
					getRadiusClass(radius),
					getPaddingClass(padding)
				)}>
				<div className="flex items-center gap-2.5">
					<Avatar size="sm" className="bg-info border-soft border">
						<AvatarImage src={AVATAR_PREVIEW_SRC} alt="Radian user" />
						<AvatarFallback>RD</AvatarFallback>
					</Avatar>
					<div className="min-w-0">
						<p className="truncate text-xs font-semibold">@radian_ui</p>
						<p className="text-fg-secondary truncate text-[11px]">
							Design system toolkit.
						</p>
					</div>
				</div>
			</div>
		</ComponentPreview>
	)
}

export function HoverCardSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const hoverCardConfig = params.components.HoverCard
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updateHoverCard()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateHoverCard({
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
				value={hoverCardConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => HOVER_CARD_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateHoverCard({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={hoverCardConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => HOVER_CARD_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateHoverCard({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Hover Card"
				preview={<HoverCardPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Hover Card"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<HoverCardPreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
