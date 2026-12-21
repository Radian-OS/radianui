"use client"

import { useState } from "react"

import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/registry/ui/sidebar"
import { Button } from "@/registry/ui/button"
import { ChevronRight, Component, RotateCcw, Shuffle } from "lucide-react"
import { AccordionSettings } from "./component-settings/accordion-settings"
import { AlertSettings } from "./component-settings/alert-settings"
import { AlertDialogSettings } from "./component-settings/alert-dialog-settings"
import { AspectRatioSettings } from "./component-settings/aspect-ratio-settings"
import { AvatarSettings } from "./component-settings/avatar-settings"
import { BadgeSettings } from "./component-settings/badge-settings"
import { BannerSettings } from "./component-settings/banner-settings"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/ui/tabs"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { COMPONENTS_DATA } from "@/config/navigation-config"
import { ButtonSettings } from "./component-settings/button-settings"
import { CalendarSettings } from "./component-settings/calendar-settings"
import { CardSettings } from "./component-settings/card-settings"
import { CheckboxSettings } from "./component-settings/checkbox-settings"
import { CollapsibleSettings } from "./component-settings/collapsible-settings"
import { CommandSettings } from "./component-settings/command-settings"
import { ContextMenuSettings } from "./component-settings/context-menu-settings"
import { CurrencyInputSettings } from "./component-settings/currency-input-settings"
import { DialogSettings } from "./component-settings/dialog-settings"
import { DrawerSettings } from "./component-settings/drawer-settings"
import { DropdownMenuSettings } from "./component-settings/dropdown-menu-settings"
import { HoverCardSettings } from "./component-settings/hover-card-settings"
import { InputSettings } from "./component-settings/input-settings"
import { MenubarSettings } from "./component-settings/menubar-settings"
import { NavigationMenuSettings } from "./component-settings/navigation-menu-settings"
import { OtpFieldSettings } from "./component-settings/otp-field-settings"
import { PopoverSettings } from "./component-settings/popover-settings"
import { RadioGroupSettings } from "./component-settings/radio-group-settings"
import { ResizableSettings } from "./component-settings/resizable-settings"
import { SelectSettings } from "./component-settings/select-settings"
import { SidebarSettings } from "./component-settings/sidebar-settings"
import { SliderSettings } from "./component-settings/slider-settings"
import { SpinnerSettings } from "./component-settings/spinner-settings"
import { SwitchSettings } from "./component-settings/switch-settings"
import { TabsSettings } from "./component-settings/tabs-settings"
import { TextAreaSettings } from "./component-settings/text-area-settings"
import { ToggleSettings } from "./component-settings/toggle-settings"
import { ToggleGroupSettings } from "./component-settings/toggle-group-settings"
import { TooltipSettings } from "./component-settings/tooltip-settings"
import { ComponentSettingsPopover } from "./components-settings-popover"

import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import { RadianIcon } from "./icons"
import { ThemerFundamentals } from "./themer-fundamentals"

const components = [...COMPONENTS_DATA].sort((a, b) => a.localeCompare(b))

export function ThemerSettings() {
	const [selectedComponent, setSelectedComponent] = useState("Button")
	const [params] = useThemerPreset()

	return (
		<Tabs
			defaultValue="fundamentals"
			className="flex min-h-0 flex-1 flex-col gap-0">
			<div className="border-border shrink-0 border-b p-2">
				<TabsList width="full" aria-label="Themer settings">
					<TabsTrigger value="fundamentals">Fundamentals</TabsTrigger>
					<TabsTrigger value="components">Components</TabsTrigger>
				</TabsList>
			</div>
			<TabsContent value="fundamentals" className="flex min-h-0 flex-col">
				<SidebarContent className="overflow-hidden">
					<ScrollArea type="auto" className="min-h-0 flex-1 pb-2">
						<ThemerFundamentals />
					</ScrollArea>
				</SidebarContent>
			</TabsContent>
			<TabsContent value="components" className="flex min-h-0 flex-col">
				<SidebarContent className="overflow-hidden">
					<ScrollArea type="auto" className="min-h-0 flex-1">
						<SidebarGroup className="py-3">
							<SidebarMenu>
								{components.map((name) => {
									const hasOverrides =
										name === "Alert Dialog"
											? params.components.AlertDialog !== undefined
											: name === "Aspect Ratio"
												? params.components.AspectRatio !== undefined
												: name === "Context Menu"
													? params.components.ContextMenu !== undefined
													: name === "Currency Input"
														? params.components.CurrencyInput !== undefined
														: name === "Dropdown Menu"
															? params.components.DropdownMenu !== undefined
															: name === "Hover Card"
																? params.components.HoverCard !== undefined
																: name === "Navigation Menu"
																	? params.components.NavigationMenu !==
																		undefined
																	: name === "OTP Field"
																		? params.components.OTPField !== undefined
																		: name === "Radio Group"
																			? params.components.RadioGroup !==
																				undefined
																			: name === "Text Area"
																				? params.components.TextArea !==
																					undefined
																				: name === "Toggle Group"
																					? params.components.ToggleGroup !==
																						undefined
																					: (name === "Accordion" ||
																							name === "Alert" ||
																							name === "Avatar" ||
																							name === "Button" ||
																							name === "Badge" ||
																							name === "Banner" ||
																							name === "Calendar" ||
																							name === "Card" ||
																							name === "Checkbox" ||
																							name === "Collapsible" ||
																							name === "Command" ||
																							name === "Dialog" ||
																							name === "Drawer" ||
																							name === "Input" ||
																							name === "Menubar" ||
																							name === "Popover" ||
																							name === "Resizable" ||
																							name === "Select" ||
																							name === "Sidebar" ||
																							name === "Slider" ||
																							name === "Spinner" ||
																							name === "Switch" ||
																							name === "Tabs" ||
																							name === "Toggle" ||
																							name === "Tooltip") &&
																						params.components[name] !==
																							undefined
									const item = (
										<SidebarMenuButton
											type="button"
											size="sm"
											isActive={selectedComponent === name}
											aria-pressed={selectedComponent === name}
											onClick={() => setSelectedComponent(name)}
											className="h-10 px-3 text-[13px] font-medium">
											<Component className="size-4" aria-hidden="true" />
											<span className="flex items-center gap-1">
												{name}
												{hasOverrides && (
													<>
														<span
															aria-hidden="true"
															className="bg-primary size-[5px] shrink-0 rounded-full"
														/>
														<span className="sr-only">
															Has component overrides
														</span>
													</>
												)}
											</span>
											<ChevronRight
												className="text-fg-tertiary! ml-auto size-4.5!"
												aria-hidden="true"
											/>
										</SidebarMenuButton>
									)
									return (
										<SidebarMenuItem key={name}>
											{name === "Accordion" ? (
												<AccordionSettings>{item}</AccordionSettings>
											) : name === "Alert" ? (
												<AlertSettings>{item}</AlertSettings>
											) : name === "Alert Dialog" ? (
												<AlertDialogSettings>{item}</AlertDialogSettings>
											) : name === "Aspect Ratio" ? (
												<AspectRatioSettings>{item}</AspectRatioSettings>
											) : name === "Avatar" ? (
												<AvatarSettings>{item}</AvatarSettings>
											) : name === "Button" ? (
												<ButtonSettings>{item}</ButtonSettings>
											) : name === "Badge" ? (
												<BadgeSettings>{item}</BadgeSettings>
											) : name === "Banner" ? (
												<BannerSettings>{item}</BannerSettings>
											) : name === "Calendar" ? (
												<CalendarSettings>{item}</CalendarSettings>
											) : name === "Card" ? (
												<CardSettings>{item}</CardSettings>
											) : name === "Checkbox" ? (
												<CheckboxSettings>{item}</CheckboxSettings>
											) : name === "Collapsible" ? (
												<CollapsibleSettings>{item}</CollapsibleSettings>
											) : name === "Command" ? (
												<CommandSettings>{item}</CommandSettings>
											) : name === "Context Menu" ? (
												<ContextMenuSettings>{item}</ContextMenuSettings>
											) : name === "Currency Input" ? (
												<CurrencyInputSettings>{item}</CurrencyInputSettings>
											) : name === "Dialog" ? (
												<DialogSettings>{item}</DialogSettings>
											) : name === "Drawer" ? (
												<DrawerSettings>{item}</DrawerSettings>
											) : name === "Dropdown Menu" ? (
												<DropdownMenuSettings>{item}</DropdownMenuSettings>
											) : name === "Hover Card" ? (
												<HoverCardSettings>{item}</HoverCardSettings>
											) : name === "Input" ? (
												<InputSettings>{item}</InputSettings>
											) : name === "Menubar" ? (
												<MenubarSettings>{item}</MenubarSettings>
											) : name === "Navigation Menu" ? (
												<NavigationMenuSettings>{item}</NavigationMenuSettings>
											) : name === "OTP Field" ? (
												<OtpFieldSettings>{item}</OtpFieldSettings>
											) : name === "Popover" ? (
												<PopoverSettings>{item}</PopoverSettings>
											) : name === "Radio Group" ? (
												<RadioGroupSettings>{item}</RadioGroupSettings>
											) : name === "Resizable" ? (
												<ResizableSettings>{item}</ResizableSettings>
											) : name === "Select" ? (
												<SelectSettings>{item}</SelectSettings>
											) : name === "Sidebar" ? (
												<SidebarSettings>{item}</SidebarSettings>
											) : name === "Slider" ? (
												<SliderSettings>{item}</SliderSettings>
											) : name === "Spinner" ? (
												<SpinnerSettings>{item}</SpinnerSettings>
											) : name === "Switch" ? (
												<SwitchSettings>{item}</SwitchSettings>
											) : name === "Tabs" ? (
												<TabsSettings>{item}</TabsSettings>
											) : name === "Text Area" ? (
												<TextAreaSettings>{item}</TextAreaSettings>
											) : name === "Toggle" ? (
												<ToggleSettings>{item}</ToggleSettings>
											) : name === "Toggle Group" ? (
												<ToggleGroupSettings>{item}</ToggleGroupSettings>
											) : name === "Tooltip" ? (
												<TooltipSettings>{item}</TooltipSettings>
											) : (
												<ComponentSettingsPopover name={name}>
													{item}
												</ComponentSettingsPopover>
											)}
										</SidebarMenuItem>
									)
								})}
							</SidebarMenu>
						</SidebarGroup>
					</ScrollArea>
				</SidebarContent>
			</TabsContent>
		</Tabs>
	)
}

export function ThemerSidebar() {
	const shuffleFundamentals = useThemerStore(
		(state) => state.shuffleFundamentals
	)
	const resetParams = useThemerStore((state) => state.resetParams)

	return (
		<Sidebar
			collapsible="none"
			className="border-border hidden h-full shrink-0 border-r sm:flex">
			<SidebarHeader className="border-border flex h-11 shrink-0 flex-row items-center justify-start gap-2 border-b px-3 py-2">
				<RadianIcon />
				<span className="text-fg text-sm font-medium">Radian themer</span>
			</SidebarHeader>
			<ThemerSettings />
			<SidebarFooter className="border-border flex flex-row gap-2 border-t px-3 py-2">
				<Button
					type="button"
					size="sm"
					variant="outline"
					className="flex-1"
					color="neutral"
					aria-keyshortcuts="s"
					onClick={shuffleFundamentals}>
					<Shuffle className="text-fg-secondary size-4" />
					Shuffle all
				</Button>
				<Button
					type="button"
					size="sm"
					variant="outline"
					className="w-fit"
					color="neutral"
					onClick={resetParams}>
					<RotateCcw className="text-fg-secondary size-4" />
					Reset
				</Button>
			</SidebarFooter>
		</Sidebar>
	)
}
