import { getThemerStyleClasses } from "@/lib/themer-preset"
import {
	buildRegistryConfig,
	DEFAULT_CONFIG,
	type ThemerConfig,
} from "@/registry/config"
import { FONTS } from "@/registry/fonts"
import { type IconLibrary } from "@/registry/icon/icon-libraries"
import {
	type BrandPreset,
	THEMER_BRAND_PRESETS,
} from "./themer-brand-presets-data"

export const WEBSITE_THEME_STYLE_ID = "website-theme-style"
export const WEBSITE_THEME_FONT_ATTR = "data-website-theme-font"

function buildCssRule(
	selector: string,
	cssVars?: Record<string, string>
): string {
	const declarations = Object.entries(cssVars ?? {})
		.filter(([, value]) => Boolean(value))
		.map(([key, value]) => `  ${key}: ${value};`)
		.join("\n")

	if (!declarations) {
		return `${selector} {}\n`
	}

	return `${selector} {\n${declarations}\n}\n`
}

function syncWebsiteThemeFonts(urls: readonly string[]) {
	const desired = new Set(urls)
	const existingLinks = document.head.querySelectorAll<HTMLLinkElement>(
		`link[${WEBSITE_THEME_FONT_ATTR}]`
	)

	const kept = new Set<string>()
	existingLinks.forEach((link) => {
		const href = link.getAttribute("href") ?? ""
		if (!desired.has(href)) {
			link.remove()
		} else {
			kept.add(href)
		}
	})

	for (const url of desired) {
		if (kept.has(url)) continue
		const link = document.createElement("link")
		link.rel = "stylesheet"
		link.href = url
		link.setAttribute(WEBSITE_THEME_FONT_ATTR, "true")
		document.head.appendChild(link)
	}
}

export function applyWebsiteThemeConfig(fullConfig: ThemerConfig): IconLibrary {
	const config = buildRegistryConfig(fullConfig)
	const cssText = [
		buildCssRule(":root, :root[data-color], html[data-color]", {
			...config.cssVars.light,
			...config.cssVars.theme,
		}),
		buildCssRule(
			".dark, .dark[data-color], html.dark[data-color]",
			config.cssVars.dark
		),
	].join("\n")

	let style = document.getElementById(
		WEBSITE_THEME_STYLE_ID
	) as HTMLStyleElement | null

	if (!style) {
		style = document.createElement("style")
		style.id = WEBSITE_THEME_STYLE_ID
		document.head.appendChild(style)
	}

	style.textContent = cssText

	const fontUrls = Array.from(
		new Set(
			[fullConfig.headingFont, fullConfig.bodyFont]
				.map(
					(value) => FONTS.find((f) => f.value === value)?.font.googleFontsUrl
				)
				.filter((url): url is string => Boolean(url))
		)
	)
	syncWebsiteThemeFonts(fontUrls)

	for (const className of Array.from(document.body.classList)) {
		if (className.startsWith("style-")) {
			document.body.classList.remove(className)
		}
	}
	document.body.classList.add(...getThemerStyleClasses(fullConfig))

	return fullConfig.iconLibrary
}

export function applyWebsiteTheme(presetId: BrandPreset): IconLibrary {
	return applyWebsiteThemeConfig({
		...DEFAULT_CONFIG,
		style: "default",
		...THEMER_BRAND_PRESETS[presetId],
	})
}
