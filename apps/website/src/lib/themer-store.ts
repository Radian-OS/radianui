import { create } from "zustand"
import { BASE_COLORS } from "@/registry/base-colors"
import { DEFAULT_CONFIG, type ThemerConfig } from "@/registry/config"
import { DENSITIES } from "@/registry/density"
import { ICON_LIBRARIES } from "@/registry/icon/icon-libraries"
import { PRIMARY_COLORS } from "@/registry/primary-colors"
import { RADIUS } from "@/registry/radius"
import { THEMES } from "@/registry/themes"

const PRIMARY_COLOR_VALUES = PRIMARY_COLORS.map((c) => c.value)
const BASE_COLOR_VALUES = BASE_COLORS.map((c) => c.value)
const HEADING_ONLY_SHUFFLE_FONTS = [
	"playfair-display",
	"fraunces",
	"instrument-serif",
	"georgia",
	"charter",
]
export const BODY_SHUFFLE_FONTS = [
	"source-serif-4",
	"lora",
	"merriweather",
	"newsreader",
	"literata",
	"spectral",
	"ibm-plex-serif",
	"pt-serif",
	"crimson-pro",
	"libre-baskerville",
	"noto-serif",
	"bitter",
	"domine",
	"vollkorn",
	"alegreya",
]
export const HEADING_SHUFFLE_FONTS = [
	...BODY_SHUFFLE_FONTS,
	...HEADING_ONLY_SHUFFLE_FONTS,
]
const RADIUS_VALUES = RADIUS.map((r) => r.value)
const DENSITY_VALUES = DENSITIES.map((d) => d.value)

function pickOther<T>(items: readonly T[], current: T): T {
	const choices =
		items.length > 1 ? items.filter((item) => item !== current) : items
	return choices[Math.floor(Math.random() * choices.length)]!
}

function randomRgbHex(current: string): string {
	let hex = current
	while (hex.toLowerCase() === current.toLowerCase()) {
		const n = Math.floor(Math.random() * 0x1000000)
		hex = `#${n.toString(16).padStart(6, "0")}`
	}
	return hex
}

function pickPrimaryColor(current: string): string {
	return Math.random() < 0.6
		? pickOther(PRIMARY_COLOR_VALUES, current)
		: randomRgbHex(current)
}

export type ThemerLockKey =
	| "primaryColor"
	| "baseColor"
	| "headingFont"
	| "bodyFont"
	| "radius"
	| "density"
	| "iconLibrary"
	| "defaultTheme"

const DEFAULT_LOCKS: Record<ThemerLockKey, boolean> = {
	primaryColor: false,
	baseColor: false,
	headingFont: false,
	bodyFont: false,
	radius: false,
	density: false,
	iconLibrary: false,
	defaultTheme: false,
}

function alignExtraLocks(
	extraColorSchemes: readonly string[],
	lockedExtraColors: readonly boolean[]
): boolean[] {
	return extraColorSchemes.map((_, i) => lockedExtraColors[i] ?? false)
}

interface ThemerStoreState {
	params: ThemerConfig
	locked: Record<ThemerLockKey, boolean>
	lockedExtraColors: boolean[]
	setParams: (updates: Partial<ThemerConfig>) => void
	removeExtraColor: (index: number) => void
	toggleLock: (key: ThemerLockKey) => void
	toggleLocks: (keys: readonly ThemerLockKey[]) => void
	toggleAllLocks: () => void
	toggleExtraColorLock: (index: number) => void
	resetParams: () => void
	shuffleFundamentals: () => void
}

export function areAllThemerSettingsLocked(
	state: Pick<ThemerStoreState, "locked" | "lockedExtraColors" | "params">
) {
	return (
		Object.values(state.locked).every(Boolean) &&
		state.params.extraColorSchemes.every(
			(_, index) => state.lockedExtraColors[index]
		)
	)
}

export const useThemerStore = create<ThemerStoreState>()((set) => ({
	params: DEFAULT_CONFIG,
	locked: DEFAULT_LOCKS,
	lockedExtraColors: [],
	setParams: (updates) =>
		set((state) => ({
			params: { ...state.params, ...updates },
			lockedExtraColors:
				updates.extraColorSchemes !== undefined
					? alignExtraLocks(updates.extraColorSchemes, state.lockedExtraColors)
					: state.lockedExtraColors,
		})),
	removeExtraColor: (index) =>
		set((state) => {
			if (index < 0 || index >= state.params.extraColorSchemes.length) {
				return state
			}
			return {
				params: {
					...state.params,
					extraColorSchemes: state.params.extraColorSchemes.filter(
						(_, i) => i !== index
					),
				},
				lockedExtraColors: alignExtraLocks(
					state.params.extraColorSchemes,
					state.lockedExtraColors
				).filter((_, i) => i !== index),
			}
		}),
	toggleLock: (key) =>
		set((state) => ({
			locked: {
				...state.locked,
				[key]: !state.locked[key],
			},
		})),
	toggleLocks: (keys) =>
		set((state) => {
			const nextLocked = !keys.every((key) => state.locked[key])
			const updates = Object.fromEntries(keys.map((key) => [key, nextLocked]))
			return {
				locked: {
					...state.locked,
					...updates,
				},
			}
		}),
	toggleAllLocks: () =>
		set((state) => {
			const locked = !areAllThemerSettingsLocked(state)
			return {
				locked: Object.fromEntries(
					Object.keys(state.locked).map((key) => [key, locked])
				) as Record<ThemerLockKey, boolean>,
				lockedExtraColors: state.params.extraColorSchemes.map(() => locked),
			}
		}),
	toggleExtraColorLock: (index) =>
		set((state) => {
			if (index < 0 || index >= state.params.extraColorSchemes.length) {
				return state
			}
			const next = alignExtraLocks(
				state.params.extraColorSchemes,
				state.lockedExtraColors
			)
			next[index] = !next[index]
			return { lockedExtraColors: next }
		}),
	resetParams: () =>
		set({
			params: DEFAULT_CONFIG,
			locked: DEFAULT_LOCKS,
			lockedExtraColors: [],
		}),
	shuffleFundamentals: () =>
		set((state) => {
			const pick = <T>(key: ThemerLockKey, items: readonly T[], current: T) =>
				state.locked[key] ? current : pickOther(items, current)

			const radius = pick("radius", RADIUS_VALUES, state.params.radius)

			return {
				params: {
					...state.params,
					primaryColor: state.locked.primaryColor
						? state.params.primaryColor
						: pickPrimaryColor(state.params.primaryColor),
					baseColor: pick(
						"baseColor",
						BASE_COLOR_VALUES,
						state.params.baseColor
					),
					headingFont: pick(
						"headingFont",
						HEADING_SHUFFLE_FONTS,
						state.params.headingFont
					),
					bodyFont: pick("bodyFont", BODY_SHUFFLE_FONTS, state.params.bodyFont),
					radius,
					controlRadius: state.locked.radius
						? state.params.controlRadius
						: radius,
					density: pick("density", DENSITY_VALUES, state.params.density),
					iconLibrary: pick(
						"iconLibrary",
						ICON_LIBRARIES,
						state.params.iconLibrary
					),
					defaultTheme: pick("defaultTheme", THEMES, state.params.defaultTheme),
				},
			}
		}),
}))
