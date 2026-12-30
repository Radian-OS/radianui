"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/registry/ui/button"

export function DesktopThemeToggler() {
	const { setTheme } = useTheme()

	return (
		<div
			role="group"
			aria-label="Color theme"
			className="bg-fill2 inline-flex h-9 items-center gap-0.5 rounded-full p-1">
			<button
				type="button"
				aria-label="Switch to light mode"
				onClick={() => setTheme("light")}
				className="text-fg-secondary dark:hover:text-fg focus-visible:ring-primary not-dark:bg-elevation-level2 flex size-7 cursor-pointer items-center justify-center rounded-full transition-colors not-dark:shadow-xs focus-visible:ring-2 focus-visible:outline-none">
				<SunIcon className="size-4" />
			</button>
			<button
				type="button"
				aria-label="Switch to dark mode"
				onClick={() => setTheme("dark")}
				className="text-fg-secondary not-dark:hover:text-fg focus-visible:ring-primary dark:bg-elevation-level2 flex size-7 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none dark:shadow-xs">
				<MoonIcon className="size-4" />
			</button>
		</div>
	)
}

export function TabletMobileThemeToggler() {
	const { setTheme } = useTheme()

	const toggleTheme = () => {
		setTheme(
			document.documentElement.classList.contains("dark") ? "light" : "dark"
		)
	}

	return (
		<Button
			aria-label="Toggle color theme"
			variant="outline"
			color="neutral"
			className="w-full"
			onClick={toggleTheme}>
			<MoonIcon className="size-5 dark:hidden" />
			<span className="dark:hidden">Dark mode</span>
			<SunIcon className="hidden size-5 dark:block" />
			<span className="hidden dark:inline">Light mode</span>
		</Button>
	)
}
