"use client"

import { type ReactNode, useState } from "react"
import { Calendar, Settings, User } from "lucide-react"
import {
	Command,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command"
import { Card, CardContent } from "@/registry/ui/card"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	COMMAND_PADDING_PRESETS,
	COMMAND_RADIUS_PRESETS,
	type CommandConfig,
	type CommandPaddingPreset,
	DEFAULT_COMMAND_CONFIG,
} from "@/registry/component-presets/command-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	COMMAND_PADDING_PRESETS
) as CommandPaddingPreset[]

export function updateCommand(updates?: Partial<CommandConfig> | null) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			Command: updates
				? {
						...DEFAULT_COMMAND_CONFIG,
						...params.components.Command,
						...updates,
					}
				: undefined,
		},
	})
}

export const setCommandConfig = updateCommand

function CommandPreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-lg px-2 transition-none" />
			}>
			<Command className="w-full">
				<CommandInput placeholder="Type a command..." />
				<CommandList>
					<CommandGroup heading="Suggestions">
						<CommandItem>
							<Calendar />
							Calendar
						</CommandItem>
						<CommandItem>
							<User />
							Profile
						</CommandItem>
						<CommandItem>
							<Settings />
							Settings
						</CommandItem>
					</CommandGroup>
				</CommandList>
			</Command>
		</ComponentPreview>
	)
}

export function CommandSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const commandConfig = params.components.Command
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updateCommand()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateCommand({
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
				value={commandConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => COMMAND_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateCommand({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={commandConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => COMMAND_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateCommand({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Command"
				preview={<CommandPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Command"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<CommandPreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
