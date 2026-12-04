import { useTheme } from "next-themes"
import { useThemerPreset } from "@/lib/themer-preset"
import type { ThemerConfig } from "@/registry/config"

type Fundamentals = Pick<
	ThemerConfig,
	| "primaryColor"
	| "extraColorSchemes"
	| "baseColor"
	| "headingFont"
	| "bodyFont"
	| "radius"
	| "controlRadius"
	| "density"
	| "iconLibrary"
	| "defaultTheme"
>

const defaults: Fundamentals = {
	primaryColor: "neutral",
	extraColorSchemes: [],
	baseColor: "default",
	headingFont: "geist",
	bodyFont: "inter",
	radius: "default",
	controlRadius: "default",
	density: "default",
	iconLibrary: "lucide",
	defaultTheme: "light",
}

const presets = {
	radian: defaults,
	google: {
		...defaults,
		primaryColor: "#0059D8",
		extraColorSchemes: ["#DB4537", "#FBBD05", "#0B9D58"],
		baseColor: "google-neutral",
		headingFont: "google-sans",
		bodyFont: "google-sans",
		radius: "fun",
		controlRadius: "fun",
		density: "relaxed",
		iconLibrary: "phosphor",
	},
	wise: {
		...defaults,
		primaryColor: "#9FE870",
		extraColorSchemes: ["#163300", "#FFD8EF", "#A0E1E1"],
		baseColor: "neutral-gray",
		headingFont: "oswald",
		radius: "fun",
		controlRadius: "fun",
		density: "relaxed",
		iconLibrary: "hugeicons",
	},
	spotify: {
		...defaults,
		primaryColor: "#1BD760",
		extraColorSchemes: ["#91EEDA", "#FFA177", "#D8A3FF"],
		headingFont: "manrope",
		bodyFont: "manrope",
		radius: "8px",
		controlRadius: "calc(infinity * 1px)",
		density: "relaxed",
		iconLibrary: "hugeicons",
		defaultTheme: "dark",
	},
	apple: {
		...defaults,
		primaryColor: "#000000",
		baseColor: "neutral-gray",
		headingFont: "arimo",
		bodyFont: "arimo",
		iconLibrary: "phosphor",
	},
	airbnb: {
		...defaults,
		primaryColor: "#FF395C",
		baseColor: "neutral-gray",
		headingFont: "questrial",
		bodyFont: "questrial",
		radius: "fun",
		controlRadius: "fun",
		iconLibrary: "hugeicons",
	},
	uber: {
		...defaults,
		primaryColor: "#000000",
		headingFont: "figtree",
		bodyFont: "figtree",
		defaultTheme: "dark",
	},
} satisfies Record<string, Fundamentals>

type BrandPreset = keyof typeof presets

export function isThemerBrandPreset(id: string): id is BrandPreset {
	return Object.hasOwn(presets, id)
}

export function getActiveThemerBrandPreset(params: ThemerConfig) {
	return Object.entries(presets).find(([, preset]) =>
		(Object.keys(preset) as (keyof Fundamentals)[]).every((key) => {
			const value = preset[key]
			if (key === "extraColorSchemes") {
				return (
					preset.extraColorSchemes.length === params.extraColorSchemes.length &&
					preset.extraColorSchemes.every(
						(color, i) =>
							color.toLowerCase() === params.extraColorSchemes[i].toLowerCase()
					)
				)
			}
			if (key === "primaryColor")
				return (
					preset.primaryColor.toLowerCase() ===
					params.primaryColor.toLowerCase()
				)
			return value === params[key]
		})
	)?.[0]
}

export function useThemerBrandPresets() {
	const [params, setParams] = useThemerPreset()
	const { setTheme } = useTheme()

	return {
		activeBrand: getActiveThemerBrandPreset(params),
		applyBrand: (id: string) => {
			if (!isThemerBrandPreset(id)) return
			const preset = presets[id]
			setParams(preset)
			setTheme(preset.defaultTheme)
		},
	}
}
