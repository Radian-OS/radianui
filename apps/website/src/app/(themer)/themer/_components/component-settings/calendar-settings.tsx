"use client"

import { type ReactNode, useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent } from "@/registry/ui/card"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	CALENDAR_PADDING_PRESETS,
	CALENDAR_RADIUS_PRESETS,
	type CalendarConfig,
	type CalendarPaddingPreset,
	DEFAULT_CALENDAR_CONFIG,
} from "@/registry/component-presets/calendar-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	CALENDAR_PADDING_PRESETS
) as CalendarPaddingPreset[]

export function updateCalendar(updates?: Partial<CalendarConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Calendar: updates
				? {
						...DEFAULT_CALENDAR_CONFIG,
						...params.components.Calendar,
						...updates,
					}
				: undefined,
		},
	})
}

export const setCalendarConfig = updateCalendar

function CalendarPreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	const [selected, setSelected] = useState<Date | undefined>(() => new Date())

	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-xl p-3 transition-none" />
			}>
			<div className="flex w-full items-center justify-center overflow-hidden">
				<Calendar
					mode="single"
					selected={selected}
					onSelect={setSelected}
					className="-my-10 origin-center scale-[0.72]"
				/>
			</div>
		</ComponentPreview>
	)
}

export function CalendarSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const calendarConfig = params.components.Calendar
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updateCalendar()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateCalendar({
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
				value={calendarConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => CALENDAR_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateCalendar({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={calendarConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => CALENDAR_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateCalendar({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Calendar"
				preview={<CalendarPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Calendar"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<CalendarPreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
