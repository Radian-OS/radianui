import { ThemerMobileLock } from "./themer-mobile-lock"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Component } from "lucide-react"
import { COMPONENTS_DATA } from "@/config/navigation-config"
import {
	DrawerClose,
	DrawerDescription,
	DrawerTitle,
} from "@/registry/ui/drawer"
import { Button, IconButton } from "@/registry/ui/button"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { AccordionSettings } from "./component-settings/accordion-settings"
import { AlertSettings } from "./component-settings/alert-settings"
import { AlertDialogSettings } from "./component-settings/alert-dialog-settings"
import { AvatarSettings } from "./component-settings/avatar-settings"
import { BadgeSettings } from "./component-settings/badge-settings"
import { BannerSettings } from "./component-settings/banner-settings"
import { ButtonSettings } from "./component-settings/button-settings"
import { CalendarSettings } from "./component-settings/calendar-settings"
import { CardSettings } from "./component-settings/card-settings"
import { CheckboxSettings } from "./component-settings/checkbox-settings"
import { CommandSettings } from "./component-settings/command-settings"
import { ContextMenuSettings } from "./component-settings/context-menu-settings"
import { CurrencyInputSettings } from "./component-settings/currency-input-settings"
import { DialogSettings } from "./component-settings/dialog-settings"
import { DrawerSettings } from "./component-settings/drawer-settings"
import { DropdownMenuSettings } from "./component-settings/dropdown-menu-settings"
import { InputSettings } from "./component-settings/input-settings"
import { OtpFieldSettings } from "./component-settings/otp-field-settings"
import { RadioGroupSettings } from "./component-settings/radio-group-settings"
import { SelectSettings } from "./component-settings/select-settings"
import { SpinnerSettings } from "./component-settings/spinner-settings"
import { SwitchSettings } from "./component-settings/switch-settings"
import { ToggleSettings } from "./component-settings/toggle-settings"
import { ToggleGroupSettings } from "./component-settings/toggle-group-settings"
import { useThemerPreset } from "@/lib/themer-preset"
import { cn } from "@/lib/utils"

const components = [...COMPONENTS_DATA].sort((a, b) => a.localeCompare(b))

export function ThemerMobileComponents() {
	const [selectedComponent, setSelectedComponent] = useState("Button")
	const [params] = useThemerPreset()

	return (
		<div className="flex min-h-0 flex-1 flex-col pb-[env(safe-area-inset-bottom)]">
			<div className="flex shrink-0 touch-none items-center justify-between px-3 pb-2">
				<div className="flex items-center gap-2">
					<DrawerClose>
						<IconButton
							size="md"
							variant="ghost"
							color="neutral"
							className="text-fg-secondary"
							aria-label="Close UI Bits">
							<ChevronLeft />
						</IconButton>
					</DrawerClose>
					<DrawerTitle className="text-fg text-base font-medium">
						UI Bits
					</DrawerTitle>
					<DrawerDescription className="sr-only">
						Browse the available Themer components.
					</DrawerDescription>
				</div>
				<ThemerMobileLock />
			</div>
			<ScrollArea
				type="auto"
				data-vaul-no-drag
				className="min-h-0 flex-1 [&>[data-slot=scroll-area-viewport]]:absolute [&>[data-slot=scroll-area-viewport]]:inset-0 [&>[data-slot=scroll-area-viewport]]:touch-pan-y [&>[data-slot=scroll-area-viewport]]:overscroll-y-contain">
				<ul className="flex flex-col gap-0.5 px-3 pb-3">
					{components.map((name) => {
						const hasOverrides =
							name === "Alert Dialog"
								? params.components.AlertDialog !== undefined
								: name === "Context Menu"
									? params.components.ContextMenu !== undefined
									: name === "Currency Input"
										? params.components.CurrencyInput !== undefined
										: name === "Dropdown Menu"
											? params.components.DropdownMenu !== undefined
											: name === "OTP Field"
												? params.components.OTPField !== undefined
												: name === "Radio Group"
													? params.components.RadioGroup !== undefined
													: name === "Toggle Group"
														? params.components.ToggleGroup !== undefined
														: (name === "Accordion" ||
																name === "Alert" ||
																name === "Avatar" ||
																name === "Button" ||
																name === "Badge" ||
																name === "Banner" ||
																name === "Calendar" ||
																name === "Card" ||
																name === "Checkbox" ||
																name === "Command" ||
																name === "Dialog" ||
																name === "Drawer" ||
																name === "Input" ||
																name === "Select" ||
																name === "Spinner" ||
																name === "Switch" ||
																name === "Toggle") &&
															params.components[name] !== undefined
						const row = (
							<Button
								size="lg"
								variant="ghost"
								color="neutral"
								aria-pressed={selectedComponent === name}
								className={cn(
									"text-fg w-full justify-start gap-2 px-2.5 font-normal",
									selectedComponent === name && "bg-fill1-alpha"
								)}
								onClick={() => setSelectedComponent(name)}>
								<Component className="text-fg-secondary" aria-hidden="true" />
								<span className="flex items-center gap-1">
									{name}
									{hasOverrides && (
										<>
											<span
												aria-hidden="true"
												className="bg-primary size-[5px] shrink-0 rounded-full"
											/>
											<span className="sr-only">Has component overrides</span>
										</>
									)}
								</span>
								<ChevronRight
									className="text-fg-secondary ml-auto size-5!"
									aria-hidden="true"
								/>
							</Button>
						)
						return (
							<li key={name}>
								{name === "Accordion" ? (
									<AccordionSettings mobile>{row}</AccordionSettings>
								) : name === "Alert" ? (
									<AlertSettings mobile>{row}</AlertSettings>
								) : name === "Alert Dialog" ? (
									<AlertDialogSettings mobile>{row}</AlertDialogSettings>
								) : name === "Avatar" ? (
									<AvatarSettings mobile>{row}</AvatarSettings>
								) : name === "Button" ? (
									<ButtonSettings mobile>{row}</ButtonSettings>
								) : name === "Badge" ? (
									<BadgeSettings mobile>{row}</BadgeSettings>
								) : name === "Banner" ? (
									<BannerSettings mobile>{row}</BannerSettings>
								) : name === "Calendar" ? (
									<CalendarSettings mobile>{row}</CalendarSettings>
								) : name === "Card" ? (
									<CardSettings mobile>{row}</CardSettings>
								) : name === "Checkbox" ? (
									<CheckboxSettings mobile>{row}</CheckboxSettings>
								) : name === "Command" ? (
									<CommandSettings mobile>{row}</CommandSettings>
								) : name === "Context Menu" ? (
									<ContextMenuSettings mobile>{row}</ContextMenuSettings>
								) : name === "Currency Input" ? (
									<CurrencyInputSettings mobile>{row}</CurrencyInputSettings>
								) : name === "Dialog" ? (
									<DialogSettings mobile>{row}</DialogSettings>
								) : name === "Drawer" ? (
									<DrawerSettings mobile>{row}</DrawerSettings>
								) : name === "Dropdown Menu" ? (
									<DropdownMenuSettings mobile>{row}</DropdownMenuSettings>
								) : name === "Input" ? (
									<InputSettings mobile>{row}</InputSettings>
								) : name === "OTP Field" ? (
									<OtpFieldSettings mobile>{row}</OtpFieldSettings>
								) : name === "Radio Group" ? (
									<RadioGroupSettings mobile>{row}</RadioGroupSettings>
								) : name === "Select" ? (
									<SelectSettings mobile>{row}</SelectSettings>
								) : name === "Spinner" ? (
									<SpinnerSettings mobile>{row}</SpinnerSettings>
								) : name === "Switch" ? (
									<SwitchSettings mobile>{row}</SwitchSettings>
								) : name === "Toggle" ? (
									<ToggleSettings mobile>{row}</ToggleSettings>
								) : name === "Toggle Group" ? (
									<ToggleGroupSettings mobile>{row}</ToggleGroupSettings>
								) : (
									row
								)}
							</li>
						)
					})}
				</ul>
			</ScrollArea>
		</div>
	)
}
