"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { useWebsiteTheme } from "@/components/website-theme-provider"
import { type BrandPreset } from "@/lib/themer-brand-presets-data"
import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { RADIAN_COLORS } from "./color-theme-dropdown"

type ThemePresetOption = {
	id: BrandPreset
	title: string
	triggerLabel?: string
	domain?: string
	logo?: string
	colorId?: string
}

const THEME_PRESET_GROUPS: readonly {
	label: string
	items: readonly ThemePresetOption[]
}[] = [
	{
		label: "Popular Brands",
		items: [
			{
				id: "radian",
				title: "Radian Default",
				triggerLabel: "Radian",
				colorId: "violet-blue",
			},
			{
				id: "google",
				title: "Google",
				domain: "google.com",
				logo: "technology/icon/google",
			},
			{
				id: "wise",
				title: "Wise",
				domain: "wise.com",
			},
			{
				id: "spotify",
				title: "Spotify",
				domain: "spotify.com",
				logo: "entertainment-gaming/icon/spotify",
			},
			{
				id: "apple",
				title: "Apple",
				domain: "apple.com",
				logo: "technology/icon/apple",
			},
			{
				id: "airbnb",
				title: "Airbnb",
				domain: "airbnb.com",
			},
			{
				id: "uber",
				title: "Uber",
				domain: "uber.com",
			},
		],
	},
	{
		label: "Pre Built Themes",
		items: [
			{ id: "sera", title: "Sera", colorId: "violet-blue" },
			{ id: "mivona", title: "Mivona", colorId: "red" },
			{ id: "debcon", title: "Debcon", colorId: "orange" },
			{ id: "solara", title: "Solara", colorId: "amber" },
			{ id: "rivo", title: "Rivo", colorId: "neon" },
			{ id: "avexis", title: "Avexis", colorId: "emerald" },
			{ id: "nexoria", title: "Nexoria", colorId: "teal" },
			{ id: "nomi", title: "Nomi", colorId: "light-blue" },
			{ id: "avenzo", title: "Avenzo", colorId: "violet-blue" },
			{ id: "xavion", title: "Xavion", colorId: "dark-orchid" },
			{ id: "qubio", title: "Qubio", colorId: "rose" },
		],
	},
]

const ALL_THEME_OPTIONS = THEME_PRESET_GROUPS.flatMap((group) => group.items)

function ThemePresetIcon({ option }: { option: ThemePresetOption }) {
	if (option.domain) {
		const fallback = `https://www.google.com/s2/favicons?sz=32&domain=${option.domain}`
		if (option.logo) {
			const lightSrc = `https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/colored/${option.logo}.svg`
			const darkSrc = `https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/colored/${option.logo}.svg`
			return (
				<>
					<img
						src={lightSrc}
						alt=""
						width={14}
						height={14}
						className="size-3.5 shrink-0 object-contain dark:hidden"
						onError={(event) => {
							if (event.currentTarget.src !== fallback) {
								event.currentTarget.src = fallback
							}
						}}
					/>
					<img
						src={darkSrc}
						alt=""
						width={14}
						height={14}
						className="hidden size-3.5 shrink-0 object-contain dark:block"
						onError={(event) => {
							if (event.currentTarget.src !== fallback) {
								event.currentTarget.src = fallback
							}
						}}
					/>
				</>
			)
		}

		return (
			<img
				src={fallback}
				alt=""
				width={14}
				height={14}
				className="size-3.5 shrink-0 object-contain"
			/>
		)
	}

	const color =
		RADIAN_COLORS.find((entry) => entry.id === option.colorId) ??
		RADIAN_COLORS[0]

	return (
		<span
			aria-hidden="true"
			className="size-3.5 shrink-0 rounded-full shadow-xs"
			style={{ background: color.gradient }}
		/>
	)
}

export function ThemePresetDropdown() {
	const { activeTheme, selectTheme } = useWebsiteTheme()
	const [isOpen, setIsOpen] = useState(false)

	const activeOption =
		ALL_THEME_OPTIONS.find((item) => item.id === activeTheme) ??
		ALL_THEME_OPTIONS[0]

	return (
		<Popover open={isOpen} onOpenChange={setIsOpen}>
			<PopoverTrigger asChild>
				<button
					type="button"
					aria-label="Change website theme"
					className="border-border bg-fill1 hover:bg-fill2 text-fg focus-visible:ring-primary flex h-9 cursor-pointer items-center gap-2 rounded-full border px-2.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:px-3">
					<ThemePresetIcon option={activeOption} />
					<span className="hidden sm:inline">
						{activeOption.triggerLabel ?? activeOption.title}
					</span>
				</button>
			</PopoverTrigger>
			<PopoverContent
				align="end"
				sideOffset={8}
				className="border-border bg-elevation-level1 no-scrollbar max-h-[380px] w-[240px] overflow-y-auto rounded-2xl border p-2 shadow-2xl backdrop-blur-md">
				<div className="flex flex-col gap-2">
					{THEME_PRESET_GROUPS.map((group) => (
						<div key={group.label} className="flex flex-col gap-0.5">
							<span className="text-fg-tertiary px-2.5 py-1.5 text-[11px] font-medium tracking-wider uppercase">
								{group.label}
							</span>
							{group.items.map((item) => {
								const isSelected = item.id === activeTheme
								return (
									<button
										key={item.id}
										type="button"
										onClick={() => {
											selectTheme(item.id)
											setIsOpen(false)
										}}
										className={cn(
											"text-fg-secondary hover:bg-fill2 hover:text-fg flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-none",
											isSelected && "bg-fill2 text-fg font-medium"
										)}>
										<ThemePresetIcon option={item} />
										<span className="truncate">{item.title}</span>
										{isSelected && (
											<Check className="text-primary ml-auto size-3.5 shrink-0" />
										)}
									</button>
								)
							})}
						</div>
					))}
				</div>
			</PopoverContent>
		</Popover>
	)
}
