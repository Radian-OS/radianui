"use client"

import { SidebarProvider, SidebarInset } from "@/registry/ui/sidebar"
import { ThemerSidebar } from "./_components/themer-sidebar"
import {
	ThemerMobileDrawer,
	ThemerMobileShortcuts,
	type MobileThemerPanel,
	type MobileThemerShortcut,
} from "./_components/themer-mobile-settings"
import {
	DeviceSize,
	PreviewMode,
	ThemerTopbar,
} from "./_components/themer-topbar"
import { ThemerCodeView } from "./_components/themer-code-view"
import { cn } from "@/lib/utils"
import {
	Suspense,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react"
import { useTheme } from "next-themes"
import {
	getThemerStyleClasses,
	isShuffleAllShortcut,
	useThemerPreset,
} from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import { buildRegistryConfig } from "@/registry/config"
import { FONTS } from "@/registry/fonts"

const THEMER_PREVIEW_STORAGE_KEY = "radian-themer-preview"
const DEFAULT_PREVIEW = "preview-03"
const VALID_LOCAL_PREVIEWS = new Set([
	"preview-02",
	"preview-03",
	"preview-04",
	"preview-05",
	"preview-06",
	"preview-07",
])
const REGISTRY_PREFIX = "registry:"
const BLOCKS_APP_URL = (
	process.env.NEXT_PUBLIC_BLOCKS_URL || "http://localhost:3005"
).replace(/\/$/, "")

type RegistryThemeCssVars = NonNullable<
	ReturnType<typeof buildRegistryConfig>["cssVars"]
>

const buildCssRule = (selector: string, cssVars?: Record<string, string>) => {
	const declarations = Object.entries(cssVars ?? {})
		.filter(([, value]) => Boolean(value))
		.map(([key, value]) => `  ${key}: ${value};`)
		.join("\n")

	if (!declarations) {
		return `${selector} {}\n`
	}

	return `${selector} {\n${declarations}\n}\n`
}

const buildStyleCssText = (cssVars: RegistryThemeCssVars | undefined) => {
	if (!cssVars) return ""
	const lightVars = buildCssRule(":root, :root[data-color], html[data-color]", {
		...cssVars.light,
		...cssVars.theme,
	})
	const darkVars = buildCssRule(
		".dark, .dark[data-color], html.dark[data-color]",
		cssVars.dark
	)

	return [lightVars, darkVars].join("\n")
}

function ThemerPage() {
	const [params] = useThemerPreset()
	const { resolvedTheme } = useTheme()
	const [selectedComponent, setSelectedComponent] = useState<string | null>(
		null
	)
	const [device, setDevice] = useState<DeviceSize>("desktop")
	const [viewMode, setViewMode] = useState<PreviewMode>("preview")
	const iframeRef = useRef<HTMLIFrameElement>(null)
	const [mobilePanel, setMobilePanel] = useState<MobileThemerPanel>("settings")
	const [selectedShortcut, setSelectedShortcut] =
		useState<MobileThemerShortcut>("preset")
	const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
	const mobileTriggerRef = useRef<HTMLButtonElement>(null)

	const openMobilePanel = (
		panel: MobileThemerPanel,
		trigger: HTMLButtonElement
	) => {
		mobileTriggerRef.current = trigger
		if (panel !== "settings") setSelectedShortcut(panel)
		setMobilePanel(panel)
		setMobileDrawerOpen(true)
	}

	useEffect(() => {
		const desktop = window.matchMedia("(min-width: 640px)")
		const closeOnDesktop = () => {
			if (desktop.matches) setMobileDrawerOpen(false)
		}
		desktop.addEventListener("change", closeOnDesktop)
		return () => desktop.removeEventListener("change", closeOnDesktop)
	}, [])

	useEffect(() => {
		try {
			const saved = localStorage.getItem(THEMER_PREVIEW_STORAGE_KEY)
			const isValid =
				saved &&
				(saved.startsWith(REGISTRY_PREFIX) || VALID_LOCAL_PREVIEWS.has(saved))
			setSelectedComponent(isValid ? saved : DEFAULT_PREVIEW)
		} catch {
			setSelectedComponent(DEFAULT_PREVIEW)
		}
	}, [])

	const handleSelectComponent = useCallback((component: string) => {
		setSelectedComponent(component)
		try {
			localStorage.setItem(THEMER_PREVIEW_STORAGE_KEY, component)
		} catch {}
	}, [])

	const iframeSrc = selectedComponent
		? selectedComponent.startsWith(REGISTRY_PREFIX)
			? `${BLOCKS_APP_URL}${selectedComponent.slice(REGISTRY_PREFIX.length)}`
			: `/preview/${selectedComponent}`
		: null

	const themerPayload = useMemo(() => {
		const config = buildRegistryConfig(params)
		const headingFont = FONTS.find((f) => f.value === params.headingFont)
		const bodyFont = FONTS.find((f) => f.value === params.bodyFont)

		return {
			cssText: buildStyleCssText(config?.cssVars),
			styleClasses: getThemerStyleClasses(params),
			resolvedTheme,
			headingFont: headingFont
				? {
						family: headingFont.font.family,
						googleFontsUrl: headingFont.font.googleFontsUrl,
					}
				: undefined,
			bodyFont: bodyFont
				? {
						family: bodyFont.font.family,
						googleFontsUrl: bodyFont.font.googleFontsUrl,
					}
				: undefined,
			iconLibrary: params.iconLibrary,
		}
	}, [params, resolvedTheme])

	const postToIframe = useCallback((message: Record<string, unknown>) => {
		iframeRef.current?.contentWindow?.postMessage(message, "*")
	}, [])

	const syncAllToIframe = useCallback(() => {
		postToIframe({
			type: "all-params-sync",
			params,
			themerPayload,
		})
	}, [params, themerPayload, postToIframe])

	useEffect(() => {
		const handleMessage = (event: MessageEvent) => {
			if (event.data?.type === "preview-ready") {
				syncAllToIframe()
			} else if (event.data?.type === "shortcut-shuffle-all") {
				useThemerStore.getState().shuffleFundamentals()
			}
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (!isShuffleAllShortcut(event)) return
			event.preventDefault()
			useThemerStore.getState().shuffleFundamentals()
		}

		window.addEventListener("message", handleMessage)
		window.addEventListener("keydown", handleKeyDown)
		return () => {
			window.removeEventListener("message", handleMessage)
			window.removeEventListener("keydown", handleKeyDown)
		}
	}, [syncAllToIframe])

	// Iframe swallows pointer events, so Radix doesn't detect outside clicks through it.
	// When focus moves to the iframe (window blur), close any open floating elements via Escape.
	useEffect(() => {
		const closeOnIframeFocus = () => {
			document.dispatchEvent(
				new KeyboardEvent("keydown", { key: "Escape", bubbles: true })
			)
		}
		window.addEventListener("blur", closeOnIframeFocus)
		return () => window.removeEventListener("blur", closeOnIframeFocus)
	}, [])

	useEffect(() => {
		syncAllToIframe()
	}, [syncAllToIframe])

	return (
		<SidebarProvider
			className="h-dvh min-h-0 overflow-hidden"
			style={{ "--sidebar-width": "min(50vw, 430px)" } as React.CSSProperties}>
			<ThemerSidebar />

			<SidebarInset className="bg-fill1 min-h-0 min-w-0">
				<ThemerTopbar
					selectedComponent={selectedComponent ?? ""}
					onSelectComponent={handleSelectComponent}
					device={device}
					onDeviceChange={setDevice}
					viewMode={viewMode}
					onViewModeChange={setViewMode}
					previewUrl={iframeSrc}
				/>
				<div
					className="relative flex min-h-0 flex-1 flex-col overflow-hidden px-2 pt-3 sm:p-4 lg:p-8"
					style={{
						backgroundImage:
							"radial-gradient(var(--color-fill2-alpha) 1px, transparent 1px)",
						backgroundSize: "20px 20px",
					}}>
					<div
						className={cn(
							"border-border bg-bg mx-auto flex min-h-0 max-w-full flex-1 overflow-hidden rounded-xl border shadow-sm transition-all duration-200",
							viewMode === "code"
								? "w-full"
								: cn(
										device === "mobile" && "w-[375px]",
										device === "tablet" && "w-[768px]",
										device === "desktop" && "w-full"
									),
							"max-sm:w-full max-sm:rounded-b-none"
						)}>
						{iframeSrc && (
							<iframe
								ref={iframeRef}
								src={iframeSrc}
								className={cn(
									"h-full w-full border-0",
									viewMode === "code" && "hidden"
								)}
								title="Preview"
								onLoad={syncAllToIframe}
							/>
						)}
						{viewMode === "code" && (
							<ThemerCodeView selectedComponent={selectedComponent} />
						)}
					</div>
				</div>
				<ThemerMobileShortcuts
					selectedShortcut={selectedShortcut}
					openPanel={mobileDrawerOpen ? mobilePanel : null}
					onSelect={openMobilePanel}
				/>
			</SidebarInset>
			<ThemerMobileDrawer
				panel={mobilePanel}
				open={mobileDrawerOpen}
				onOpenChange={setMobileDrawerOpen}
				onOpenAllSettings={() => setMobilePanel("settings")}
				onSelectShortcut={(panel) => {
					if (panel === mobilePanel) {
						setMobileDrawerOpen(false)
					} else {
						setSelectedShortcut(panel)
						setMobilePanel(panel)
					}
				}}
				onCloseAutoFocus={(event) => {
					event.preventDefault()
					mobileTriggerRef.current?.focus({ preventScroll: true })
				}}
			/>
		</SidebarProvider>
	)
}

export default function ThemerPageWrapper() {
	return (
		<Suspense fallback={<div className="bg-fill2 flex h-dvh w-full" />}>
			<ThemerPage />
		</Suspense>
	)
}
