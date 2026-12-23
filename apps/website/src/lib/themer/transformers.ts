import { transformAccordionCode } from "./transform-accordion"
import { transformAlertCode } from "./transform-alert"
import { transformAlertDialogCode } from "./transform-alert-dialog"
import { transformAspectRatioCode } from "./transform-aspect-ratio"
import { transformAvatarCode } from "./transform-avatar"
import { transformBadgeCode } from "./transform-badge"
import { transformBannerCode } from "./transform-banner"
import { transformCalendarCode } from "./transform-calendar"
import { transformCardCode } from "./transform-card"
import { transformButtonCode } from "./transform-button"
import { transformCheckboxCode } from "./transform-checkbox"
import { transformCollapsibleCode } from "./transform-collapsible"
import { transformCommandCode } from "./transform-command"
import { transformContextMenuCode } from "./transform-context-menu"
import { transformCurrencyInputCode } from "./transform-currency-input"
import { transformDialogCode } from "./transform-dialog"
import { transformDrawerCode } from "./transform-drawer"
import { transformDropdownMenuCode } from "./transform-dropdown-menu"
import { transformHoverCardCode } from "./transform-hover-card"
import { transformInputCode } from "./transform-input"
import { transformMenubarCode } from "./transform-menubar"
import { transformNavigationMenuCode } from "./transform-navigation-menu"
import { transformOtpFieldCode } from "./transform-otp-field"
import { transformPopoverCode } from "./transform-popover"
import { transformRadioGroupCode } from "./transform-radio-group"
import { transformResizableCode } from "./transform-resizable"
import { transformSelectCode } from "./transform-select"
import { transformSidebarCode } from "./transform-sidebar"
import { transformSliderCode } from "./transform-slider"
import { transformSwitchCode } from "./transform-switch"
import { transformSpinnerCode } from "./transform-spinner"
import { transformTabsCode } from "./transform-tabs"
import { transformTextAreaCode } from "./transform-text-area"
import { transformToggleCode } from "./transform-toggle"
import { transformToggleGroupCode } from "./transform-toggle-group"
import { transformTooltipCode } from "./transform-tooltip"

export interface RegistryFile {
	name: string
	content: string
	type: string
}

export interface RegistryItem {
	name: string
	description?: string
	dependencies?: string[]
	registryDependencies?: string[]
	files: RegistryFile[]
	type: string
}

export type ComponentTransformer<T = unknown> = (
	sourceCode: string,
	config: T
) => string

export const COMPONENT_TRANSFORMERS: Record<
	string,
	ComponentTransformer<any>
> = {
	button: transformButtonCode,
	badge: transformBadgeCode,
	banner: transformBannerCode,
	calendar: transformCalendarCode,
	card: transformCardCode,
	accordion: transformAccordionCode,
	alert: transformAlertCode,
	"alert-dialog": transformAlertDialogCode,
	"aspect-ratio": transformAspectRatioCode,
	checkbox: transformCheckboxCode,
	collapsible: transformCollapsibleCode,
	command: transformCommandCode,
	"context-menu": transformContextMenuCode,
	"currency-input": transformCurrencyInputCode,
	dialog: transformDialogCode,
	drawer: transformDrawerCode,
	"dropdown-menu": transformDropdownMenuCode,
	"hover-card": transformHoverCardCode,
	avatar: transformAvatarCode,
	input: transformInputCode,
	menubar: transformMenubarCode,
	"navigation-menu": transformNavigationMenuCode,
	"otp-field": transformOtpFieldCode,
	popover: transformPopoverCode,
	"radio-group": transformRadioGroupCode,
	resizable: transformResizableCode,
	select: transformSelectCode,
	sidebar: transformSidebarCode,
	slider: transformSliderCode,
	switch: transformSwitchCode,
	spinner: transformSpinnerCode,
	tabs: transformTabsCode,
	"text-area": transformTextAreaCode,
	toggle: transformToggleCode,
	"toggle-group": transformToggleGroupCode,
	tooltip: transformTooltipCode,
}
