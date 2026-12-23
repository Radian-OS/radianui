"use client"

import { type ReactNode, useState } from "react"
import { Card, CardContent } from "@/registry/ui/card"
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import {
	DEFAULT_NAVIGATION_MENU_CONFIG,
	NAVIGATION_MENU_PADDING_PRESETS,
	NAVIGATION_MENU_RADIUS_PRESETS,
	type NavigationMenuConfig,
	type NavigationMenuPaddingPreset,
} from "@/registry/component-presets/navigation-menu-presets"
import { cn } from "@/lib/utils"
import { ComponentSettingsPopover } from "../components-settings-popover"
import { ComponentPreview, type PreviewDimensions } from "./component-preview"
import { MobileComponentSettings } from "./mobile-component-settings"
import { PresetSlider } from "./preset-slider"

const PRESET_NAMES = Object.keys(
	NAVIGATION_MENU_PADDING_PRESETS
) as NavigationMenuPaddingPreset[]

export function updateNavigationMenu(
	updates?: Partial<NavigationMenuConfig> | null
) {
	const { params, setParams } = useThemerStore.getState()
	setParams({
		components: {
			...params.components,
			NavigationMenu: updates
				? {
						...DEFAULT_NAVIGATION_MENU_CONFIG,
						...params.components.NavigationMenu,
						...updates,
					}
				: undefined,
		},
	})
}

export const setNavigationMenuConfig = updateNavigationMenu

function NavigationMenuPreview({
	onMeasure,
}: {
	onMeasure?: (dimensions: PreviewDimensions) => void
}) {
	return (
		<ComponentPreview
			onMeasure={onMeasure}
			defaultSample={
				onMeasure && <div className="rounded-md px-4 transition-none" />
			}>
			<NavigationMenu viewport={false}>
				<NavigationMenuList>
					<NavigationMenuItem>
						<NavigationMenuTrigger>Docs</NavigationMenuTrigger>
						<NavigationMenuContent align="left">
							<div className="flex w-40 flex-col gap-1">
								<NavigationMenuLink href="#getting-started">
									<span className="font-medium">Getting Started</span>
									<span className="text-fg-secondary text-xs">
										Install and setup
									</span>
								</NavigationMenuLink>
								<NavigationMenuLink href="#tokens">
									<span className="font-medium">Tokens</span>
									<span className="text-fg-secondary text-xs">
										Colors & spacing
									</span>
								</NavigationMenuLink>
							</div>
						</NavigationMenuContent>
					</NavigationMenuItem>
					<NavigationMenuItem>
						<NavigationMenuTrigger>Components</NavigationMenuTrigger>
						<NavigationMenuContent align="right">
							<div className="flex w-40 flex-col gap-1">
								<NavigationMenuLink href="#buttons">
									<span className="font-medium">Buttons</span>
								</NavigationMenuLink>
								<NavigationMenuLink href="#menus">
									<span className="font-medium">Menus</span>
								</NavigationMenuLink>
							</div>
						</NavigationMenuContent>
					</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>
		</ComponentPreview>
	)
}

export function NavigationMenuSettings({
	children,
	mobile = false,
}: {
	children: ReactNode
	mobile?: boolean
}) {
	const [params] = useThemerPreset()
	const navigationMenuConfig = params.components.NavigationMenu
	const [dimensions, setDimensions] = useState<PreviewDimensions>()

	const reset = () => {
		updateNavigationMenu()
	}
	const shuffle = () => {
		const pickPreset = () =>
			PRESET_NAMES[Math.floor(Math.random() * PRESET_NAMES.length)]
		updateNavigationMenu({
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
				value={navigationMenuConfig?.radius}
				defaultLabel={
					params.style === "default" || params.radius !== "default"
						? "Themer default"
						: "Component default"
				}
				defaultValue={dimensions?.radius}
				presetValue={(preset) => NAVIGATION_MENU_RADIUS_PRESETS[preset]}
				onValueChange={(radius) => updateNavigationMenu({ radius })}
			/>
			<PresetSlider
				className={mobile ? "px-1 py-1.5" : undefined}
				options={PRESET_NAMES}
				label="Padding"
				value={navigationMenuConfig?.padding}
				defaultLabel="Component default"
				defaultValue={dimensions?.padding}
				presetValue={(preset) => NAVIGATION_MENU_PADDING_PRESETS[preset]}
				onValueChange={(padding) => updateNavigationMenu({ padding })}
			/>
		</div>
	)

	if (mobile) {
		return (
			<MobileComponentSettings
				name="Navigation Menu"
				preview={<NavigationMenuPreview onMeasure={setDimensions} />}
				controls={controls}
				onReset={reset}
				onShuffle={shuffle}>
				{children}
			</MobileComponentSettings>
		)
	}

	return (
		<ComponentSettingsPopover
			name="Navigation Menu"
			onReset={reset}
			onShuffle={shuffle}
			content={
				<div className="flex flex-col gap-4 p-2.5">
					<Card className="bg-fill1 gap-1 rounded-xl border-0 p-1 shadow-none">
						<CardContent className="p-0">
							<NavigationMenuPreview onMeasure={setDimensions} />
						</CardContent>
					</Card>

					{controls}
				</div>
			}>
			{children}
		</ComponentSettingsPopover>
	)
}
