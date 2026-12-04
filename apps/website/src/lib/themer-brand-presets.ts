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
	mivona: {
		headingFont: "fraunces",
		bodyFont: "manrope",
		radius: "rounded",
		controlRadius: "rounded",
		density: "relaxed",
		iconLibrary: "hugeicons",
	},
	debcon: {
		headingFont: "space-grotesk",
		bodyFont: "ibm-plex-sans",
		radius: "flat",
		controlRadius: "flat",
		density: "compact",
		iconLibrary: "tabler",
	},
	solara: {
		headingFont: "outfit",
		bodyFont: "nunito-sans",
		radius: "fun",
		controlRadius: "fun",
		density: "spacious",
		iconLibrary: "phosphor",
	},
	rivo: {
		headingFont: "manrope",
		bodyFont: "inter",
		radius: "rounded",
		controlRadius: "rounded",
		density: "cozy",
		iconLibrary: "lucide",
	},
	avexis: {
		headingFont: "nunito",
		bodyFont: "dm-sans",
		radius: "fun",
		controlRadius: "fun",
		density: "relaxed",
		iconLibrary: "hugeicons",
	},
	nexoria: {
		headingFont: "sora",
		bodyFont: "inter",
		radius: "default",
		controlRadius: "default",
		density: "cozy",
		iconLibrary: "phosphor",
	},
	nomi: {
		headingFont: "plus-jakarta-sans",
		bodyFont: "geist",
		radius: "flat",
		controlRadius: "flat",
		density: "compact",
		iconLibrary: "tabler",
	},
	avenzo: {
		headingFont: "urbanist",
		bodyFont: "manrope",
		radius: "default",
		controlRadius: "default",
		density: "default",
		iconLibrary: "lucide",
	},
	xavion: {
		headingFont: "space-grotesk",
		bodyFont: "outfit",
		radius: "fun",
		controlRadius: "fun",
		density: "spacious",
		iconLibrary: "phosphor",
	},
	qubio: {
		headingFont: "dm-serif-display",
		bodyFont: "dm-sans",
		radius: "rounded",
		controlRadius: "rounded",
		density: "relaxed",
		iconLibrary: "hugeicons",
	},
} satisfies Record<string, Partial<Fundamentals>>

type BrandPreset = keyof typeof presets

export function isThemerBrandPreset(id: string): id is BrandPreset {
	return Object.hasOwn(presets, id)
}

export function getActiveThemerBrandPreset(
	params: ThemerConfig,
	requirePalette = false
) {
	return Object.entries<Partial<Fundamentals>>(presets).find(
		([, preset]) =>
			(!requirePalette || preset.primaryColor !== undefined) &&
			(Object.keys(preset) as (keyof Fundamentals)[]).every((key) => {
				const value = preset[key]
				if (key === "extraColorSchemes") {
					return (
						preset.extraColorSchemes !== undefined &&
						preset.extraColorSchemes.length ===
							params.extraColorSchemes.length &&
						preset.extraColorSchemes.every(
							(color, i) =>
								color.toLowerCase() ===
								params.extraColorSchemes[i].toLowerCase()
						)
					)
				}
				if (key === "primaryColor")
					return (
						preset.primaryColor?.toLowerCase() ===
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
			if ("defaultTheme" in preset) setTheme(preset.defaultTheme)
		},
	}
}
