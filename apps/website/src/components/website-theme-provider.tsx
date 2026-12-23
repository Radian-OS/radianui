"use client"

import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import {
	type BrandPreset,
	isThemerBrandPreset,
	THEMER_BRAND_PRESETS,
} from "@/lib/themer-brand-presets-data"
import { type IconLibrary } from "@/registry/icon/icon-libraries"
import { IconLibraryProvider } from "@/registry/icon/icon-library"

export const WEBSITE_THEME_STORAGE_KEY = "radian-website-theme"
export const WEBSITE_COLOR_CHANGE_EVENT = "radian-color-change"
const COLOR_STORAGE_KEY = "radian-primary-color"
const WEBSITE_THEME_STYLE_ID = "website-theme-style"
const WEBSITE_THEME_FONT_ATTR = "data-website-theme-font"

interface WebsiteThemeContextValue {
	activeTheme: BrandPreset
	selectTheme: (id: BrandPreset) => void
}

const WebsiteThemeContext = createContext<WebsiteThemeContextValue>({
	activeTheme: "radian",
	selectTheme: () => {},
})

export function useWebsiteTheme() {
	return useContext(WebsiteThemeContext)
}

function clearWebsiteTheme() {
	document.getElementById(WEBSITE_THEME_STYLE_ID)?.remove()
	document.head
		.querySelectorAll(`link[${WEBSITE_THEME_FONT_ATTR}]`)
		.forEach((el) => el.remove())

	for (const className of Array.from(document.body.classList)) {
		if (className.startsWith("style-")) {
			document.body.classList.remove(className)
		}
	}
	document.body.classList.add("style-default")
}

export function WebsiteThemeProvider({ children }: { children: ReactNode }) {
	const pathname = usePathname()
	const { setTheme } = useTheme()
	const isThemerRoute =
		pathname.startsWith("/themer") || pathname.startsWith("/preview")

	const [activeTheme, setActiveTheme] = useState<BrandPreset>("radian")
	const [iconLibrary, setIconLibrary] = useState<IconLibrary>("lucide")
	const hasAppliedRef = useRef(false)

	useEffect(() => {
		try {
			const saved = localStorage.getItem(WEBSITE_THEME_STORAGE_KEY)
			if (saved && isThemerBrandPreset(saved)) {
				setActiveTheme(saved)
			}
		} catch {}

		const handleStorage = (event: StorageEvent) => {
			if (event.key !== WEBSITE_THEME_STORAGE_KEY) return
			if (event.newValue && isThemerBrandPreset(event.newValue)) {
				setActiveTheme(event.newValue)
			} else {
				setActiveTheme("radian")
			}
		}

		window.addEventListener("storage", handleStorage)
		return () => window.removeEventListener("storage", handleStorage)
	}, [])

	useEffect(() => {
		let cancelled = false

		if (isThemerRoute || activeTheme === "radian") {
			if (hasAppliedRef.current) {
				clearWebsiteTheme()
				hasAppliedRef.current = false
			}
			setIconLibrary("lucide")
			return
		}

		void import("@/lib/apply-website-theme").then(({ applyWebsiteTheme }) => {
			if (cancelled) return
			const nextIconLibrary = applyWebsiteTheme(activeTheme)
			hasAppliedRef.current = true
			setIconLibrary(nextIconLibrary)
		})

		return () => {
			cancelled = true
		}
	}, [activeTheme, isThemerRoute])

	const selectTheme = useCallback(
		(id: BrandPreset) => {
			setActiveTheme(id)

			try {
				if (id === "radian") {
					localStorage.removeItem(WEBSITE_THEME_STORAGE_KEY)
				} else {
					localStorage.setItem(WEBSITE_THEME_STORAGE_KEY, id)
				}
				localStorage.removeItem(COLOR_STORAGE_KEY)
			} catch {}

			document.documentElement.removeAttribute("data-color")
			window.dispatchEvent(
				new CustomEvent(WEBSITE_COLOR_CHANGE_EVENT, { detail: "neutral" })
			)

			const preset = THEMER_BRAND_PRESETS[id]
			if ("defaultTheme" in preset && preset.defaultTheme) {
				setTheme(preset.defaultTheme)
			}
		},
		[setTheme]
	)

	const value = useMemo(
		() => ({ activeTheme, selectTheme }),
		[activeTheme, selectTheme]
	)

	return (
		<WebsiteThemeContext.Provider value={value}>
			<IconLibraryProvider value={iconLibrary}>{children}</IconLibraryProvider>
		</WebsiteThemeContext.Provider>
	)
}
