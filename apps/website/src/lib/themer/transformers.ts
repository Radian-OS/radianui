import { transformAccordionCode } from "./transform-accordion"
import { transformAlertCode } from "./transform-alert"
import { transformAlertDialogCode } from "./transform-alert-dialog"
import { transformAvatarCode } from "./transform-avatar"
import { transformBadgeCode } from "./transform-badge"
import { transformBannerCode } from "./transform-banner"
import { transformCalendarCode } from "./transform-calendar"
import { transformCardCode } from "./transform-card"
import { transformButtonCode } from "./transform-button"
import { transformCheckboxCode } from "./transform-checkbox"
import { transformCommandCode } from "./transform-command"
import { transformContextMenuCode } from "./transform-context-menu"
import { transformCurrencyInputCode } from "./transform-currency-input"
import { transformDialogCode } from "./transform-dialog"
import { transformDrawerCode } from "./transform-drawer"
import { transformDropdownMenuCode } from "./transform-dropdown-menu"
import { transformInputCode } from "./transform-input"
import { transformOtpFieldCode } from "./transform-otp-field"
import { transformRadioGroupCode } from "./transform-radio-group"
import { transformSelectCode } from "./transform-select"
import { transformSwitchCode } from "./transform-switch"
import { transformSpinnerCode } from "./transform-spinner"
import { transformToggleCode } from "./transform-toggle"
import { transformToggleGroupCode } from "./transform-toggle-group"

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
	checkbox: transformCheckboxCode,
	command: transformCommandCode,
	"context-menu": transformContextMenuCode,
	"currency-input": transformCurrencyInputCode,
	dialog: transformDialogCode,
	drawer: transformDrawerCode,
	"dropdown-menu": transformDropdownMenuCode,
	avatar: transformAvatarCode,
	input: transformInputCode,
	"otp-field": transformOtpFieldCode,
	"radio-group": transformRadioGroupCode,
	select: transformSelectCode,
	switch: transformSwitchCode,
	spinner: transformSpinnerCode,
	toggle: transformToggleCode,
	"toggle-group": transformToggleGroupCode,
}
