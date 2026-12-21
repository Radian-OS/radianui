import { type ThemerConfig } from "@/registry/config"
import { DEFAULT_THEME } from "@/registry/themes"

export type BrandPresetFundamentals = Pick<
	ThemerConfig,
	| "style"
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

export const THEMER_BRAND_PRESET_DEFAULTS: BrandPresetFundamentals = {
	style: "default",
	primaryColor: "violet-blue",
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

export const THEMER_BRAND_PRESETS = {
	radian: {
		...THEMER_BRAND_PRESET_DEFAULTS,
		defaultTheme: DEFAULT_THEME,
	},
	google: {
		...THEMER_BRAND_PRESET_DEFAULTS,
		style: "material",
		primaryColor: "#336EF3",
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
		...THEMER_BRAND_PRESET_DEFAULTS,
		style: "neptune",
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
		...THEMER_BRAND_PRESET_DEFAULTS,
		style: "encore",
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
		...THEMER_BRAND_PRESET_DEFAULTS,
		primaryColor: "#000000",
		baseColor: "neutral-gray",
		headingFont: "arimo",
		bodyFont: "arimo",
		iconLibrary: "phosphor",
	},
	airbnb: {
		...THEMER_BRAND_PRESET_DEFAULTS,
		style: "airbnb",
		primaryColor: "#FF395C",
		baseColor: "neutral-gray",
		headingFont: "questrial",
		bodyFont: "questrial",
		radius: "fun",
		controlRadius: "fun",
		iconLibrary: "hugeicons",
	},
	uber: {
		...THEMER_BRAND_PRESET_DEFAULTS,
		primaryColor: "#000000",
		headingFont: "figtree",
		bodyFont: "figtree",
		defaultTheme: "dark",
	},
	mivona: {
		primaryColor: "red",
		headingFont: "fraunces",
		bodyFont: "manrope",
		radius: "rounded",
		controlRadius: "rounded",
		density: "relaxed",
		iconLibrary: "hugeicons",
	},
	debcon: {
		primaryColor: "orange",
		headingFont: "space-grotesk",
		bodyFont: "ibm-plex-sans",
		radius: "flat",
		controlRadius: "flat",
		density: "compact",
		iconLibrary: "tabler",
	},
	solara: {
		primaryColor: "amber",
		headingFont: "outfit",
		bodyFont: "nunito-sans",
		radius: "fun",
		controlRadius: "fun",
		density: "spacious",
		iconLibrary: "phosphor",
	},
	rivo: {
		primaryColor: "neon",
		headingFont: "manrope",
		bodyFont: "inter",
		radius: "rounded",
		controlRadius: "rounded",
		density: "cozy",
		iconLibrary: "lucide",
	},
	avexis: {
		primaryColor: "emerald",
		headingFont: "nunito",
		bodyFont: "dm-sans",
		radius: "fun",
		controlRadius: "fun",
		density: "relaxed",
		iconLibrary: "hugeicons",
	},
	nexoria: {
		primaryColor: "teal",
		headingFont: "sora",
		bodyFont: "inter",
		radius: "default",
		controlRadius: "default",
		density: "cozy",
		iconLibrary: "phosphor",
	},
	nomi: {
		primaryColor: "light-blue",
		headingFont: "plus-jakarta-sans",
		bodyFont: "geist",
		radius: "flat",
		controlRadius: "flat",
		density: "compact",
		iconLibrary: "tabler",
	},
	avenzo: {
		primaryColor: "violet-blue",
		headingFont: "urbanist",
		bodyFont: "manrope",
		radius: "default",
		controlRadius: "default",
		density: "default",
		iconLibrary: "lucide",
	},
	xavion: {
		primaryColor: "dark-orchid",
		headingFont: "space-grotesk",
		bodyFont: "outfit",
		radius: "fun",
		controlRadius: "fun",
		density: "spacious",
		iconLibrary: "phosphor",
	},
	qubio: {
		primaryColor: "rose",
		headingFont: "dm-serif-display",
		bodyFont: "dm-sans",
		radius: "rounded",
		controlRadius: "rounded",
		density: "relaxed",
		iconLibrary: "hugeicons",
	},
	sera: {
		...THEMER_BRAND_PRESET_DEFAULTS,
		style: "sera",
		headingFont: "playfair-display",
		bodyFont: "playfair-display",
		radius: "flat",
		controlRadius: "flat",
		defaultTheme: "system",
	},
} satisfies Record<string, Partial<BrandPresetFundamentals>>

export type BrandPreset = keyof typeof THEMER_BRAND_PRESETS

export function isThemerBrandPreset(id: string): id is BrandPreset {
	return Object.hasOwn(THEMER_BRAND_PRESETS, id)
}
