import type { ComponentType, ReactNode } from "react"
import type { ThemerConfig } from "@/registry/config"
import { AccordionSettings } from "./accordion-settings"
import { AlertDialogSettings } from "./alert-dialog-settings"
import { AlertSettings } from "./alert-settings"
import { AspectRatioSettings } from "./aspect-ratio-settings"
import { AvatarSettings } from "./avatar-settings"
import { BadgeSettings } from "./badge-settings"
import { BannerSettings } from "./banner-settings"
import { ButtonSettings } from "./button-settings"
import { CalendarSettings } from "./calendar-settings"
import { CardSettings } from "./card-settings"
import { CheckboxSettings } from "./checkbox-settings"
import { CollapsibleSettings } from "./collapsible-settings"
import { CommandSettings } from "./command-settings"
import { ContextMenuSettings } from "./context-menu-settings"
import { CurrencyInputSettings } from "./currency-input-settings"
import { DialogSettings } from "./dialog-settings"
import { DrawerSettings } from "./drawer-settings"
import { DropdownMenuSettings } from "./dropdown-menu-settings"
import { HoverCardSettings } from "./hover-card-settings"
import { InputSettings } from "./input-settings"
import { MenubarSettings } from "./menubar-settings"
import { NavigationMenuSettings } from "./navigation-menu-settings"
import { OtpFieldSettings } from "./otp-field-settings"
import { PopoverSettings } from "./popover-settings"
import { RadioGroupSettings } from "./radio-group-settings"
import { ResizableSettings } from "./resizable-settings"
import { SelectSettings } from "./select-settings"
import { SidebarSettings } from "./sidebar-settings"
import { SliderSettings } from "./slider-settings"
import { SpinnerSettings } from "./spinner-settings"
import { SwitchSettings } from "./switch-settings"
import { TabsSettings } from "./tabs-settings"
import { TextAreaSettings } from "./text-area-settings"
import { ToggleGroupSettings } from "./toggle-group-settings"
import { ToggleSettings } from "./toggle-settings"
import { TooltipSettings } from "./tooltip-settings"

export type ThemerComponentEntry = {
	name: string
	configKey: keyof ThemerConfig["components"]
	Settings: ComponentType<{ children: ReactNode; mobile?: boolean }>
}

export const THEMER_COMPONENTS: ThemerComponentEntry[] = [
	{ name: "Accordion", configKey: "Accordion", Settings: AccordionSettings },
	{ name: "Alert", configKey: "Alert", Settings: AlertSettings },
	{
		name: "Alert Dialog",
		configKey: "AlertDialog",
		Settings: AlertDialogSettings,
	},
	{
		name: "Aspect Ratio",
		configKey: "AspectRatio",
		Settings: AspectRatioSettings,
	},
	{ name: "Avatar", configKey: "Avatar", Settings: AvatarSettings },
	{ name: "Badge", configKey: "Badge", Settings: BadgeSettings },
	{ name: "Banner", configKey: "Banner", Settings: BannerSettings },
	{ name: "Button", configKey: "Button", Settings: ButtonSettings },
	{ name: "Calendar", configKey: "Calendar", Settings: CalendarSettings },
	{ name: "Card", configKey: "Card", Settings: CardSettings },
	{ name: "Checkbox", configKey: "Checkbox", Settings: CheckboxSettings },
	{
		name: "Collapsible",
		configKey: "Collapsible",
		Settings: CollapsibleSettings,
	},
	{ name: "Command", configKey: "Command", Settings: CommandSettings },
	{
		name: "Context Menu",
		configKey: "ContextMenu",
		Settings: ContextMenuSettings,
	},
	{
		name: "Currency Input",
		configKey: "CurrencyInput",
		Settings: CurrencyInputSettings,
	},
	{ name: "Dialog", configKey: "Dialog", Settings: DialogSettings },
	{ name: "Drawer", configKey: "Drawer", Settings: DrawerSettings },
	{
		name: "Dropdown Menu",
		configKey: "DropdownMenu",
		Settings: DropdownMenuSettings,
	},
	{ name: "Hover Card", configKey: "HoverCard", Settings: HoverCardSettings },
	{ name: "Input", configKey: "Input", Settings: InputSettings },
	{ name: "Menubar", configKey: "Menubar", Settings: MenubarSettings },
	{
		name: "Navigation Menu",
		configKey: "NavigationMenu",
		Settings: NavigationMenuSettings,
	},
	{ name: "OTP Field", configKey: "OTPField", Settings: OtpFieldSettings },
	{ name: "Popover", configKey: "Popover", Settings: PopoverSettings },
	{
		name: "Radio Group",
		configKey: "RadioGroup",
		Settings: RadioGroupSettings,
	},
	{ name: "Resizable", configKey: "Resizable", Settings: ResizableSettings },
	{ name: "Select", configKey: "Select", Settings: SelectSettings },
	{ name: "Sidebar", configKey: "Sidebar", Settings: SidebarSettings },
	{ name: "Slider", configKey: "Slider", Settings: SliderSettings },
	{ name: "Spinner", configKey: "Spinner", Settings: SpinnerSettings },
	{ name: "Switch", configKey: "Switch", Settings: SwitchSettings },
	{ name: "Tabs", configKey: "Tabs", Settings: TabsSettings },
	{ name: "Text Area", configKey: "TextArea", Settings: TextAreaSettings },
	{ name: "Toggle", configKey: "Toggle", Settings: ToggleSettings },
	{
		name: "Toggle Group",
		configKey: "ToggleGroup",
		Settings: ToggleGroupSettings,
	},
	{ name: "Tooltip", configKey: "Tooltip", Settings: TooltipSettings },
]
