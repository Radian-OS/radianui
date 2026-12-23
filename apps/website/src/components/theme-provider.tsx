"use client"

import { useCallback, useEffect } from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"
import type { ComponentProps } from "react"

function ThemeShortcut() {
	const { resolvedTheme, setTheme } = useTheme()
	const toggleTheme = useCallback(() => {
		setTheme(resolvedTheme === "dark" ? "light" : "dark")
	}, [resolvedTheme, setTheme])

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (
				event.defaultPrevented ||
				event.repeat ||
				event.isComposing ||
				event.altKey ||
				event.ctrlKey ||
				event.metaKey ||
				event.key.toLowerCase() !== "d"
			)
				return

			const target = event.target
			if (
				target instanceof HTMLElement &&
				(target.isContentEditable ||
					target.closest('textarea, [role="textbox"]') ||
					(target instanceof HTMLInputElement &&
						/^(text|search|email|url|tel|password|number|date|datetime-local|month|time|week)$/.test(
							target.type
						)))
			)
				return

			event.preventDefault()
			toggleTheme()
		}

		window.addEventListener("keydown", onKeyDown)
		return () => window.removeEventListener("keydown", onKeyDown)
	}, [toggleTheme])

	return null
}

export function ThemeProvider({
	children,
	...props
}: ComponentProps<typeof NextThemesProvider>) {
	return (
		<NextThemesProvider {...props}>
			<ThemeShortcut />
			{children}
		</NextThemesProvider>
	)
}
