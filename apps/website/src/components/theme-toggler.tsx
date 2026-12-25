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
			className="bg-fill1 border-soft inline-flex h-9 items-center gap-0.5 rounded-full border p-0.5">
			<button
				type="button"
				aria-label="Switch to light mode"
				onClick={() => setTheme("light")}
				className="not-dark:bg-fg not-dark:text-bg dark:text-fg-tertiary dark:hover:text-fg flex size-7.5 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none">
				<SunIcon className="size-4" />
			</button>
			<button
				type="button"
				aria-label="Switch to dark mode"
				onClick={() => setTheme("dark")}
				className="dark:bg-fg dark:text-bg not-dark:text-fg-tertiary not-dark:hover:text-fg flex size-7.5 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none">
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
