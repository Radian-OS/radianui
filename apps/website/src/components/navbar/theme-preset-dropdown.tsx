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
				triggerLabel: "Default",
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
	if (option.id === "radian") {
		return (
			<svg
				width={18}
				height={18}
				viewBox="0 0 48 48"
				xmlns="http://www.w3.org/2000/svg"
				aria-hidden="true"
				className="size-4.5 shrink-0">
				<rect width="48" height="48" rx="12" fill="var(--color-violet-blue)" />
				<path
					d="M41.5168 16.9408C41.8032 17.0048 41.7296 17.6544 41.5744 17.9024C41.3024 18.3328 40.3776 18.9408 38.4048 19.928C29.7776 23.9328 21.8896 26.7072 11.0432 29.6032C9.64159 29.9776 8.59999 30.072 7.82399 30.072C7.04799 30.072 5.68639 29.808 6.69119 29.1328C7.69599 28.4576 8.15039 28.192 8.47039 28.0048C12.3664 25.8368 12.1808 24.2832 13.5296 20.3104C15.4896 13.8592 23.1792 10.888 29.1872 13.6656C31.3696 14.64 32.7504 16.3664 35.0944 16.9536C36.4176 17.288 38.3152 17.2592 39.704 17.1136C40.256 17.12 40.968 16.8176 41.5152 16.9408H41.5168ZM20.3728 23.6928C22.7728 22.8336 25.6032 21.8848 27.608 21.1136C28.2272 20.8736 28.8048 20.6944 29.4448 20.3936C29.7264 20.2592 29.992 20.0544 30.28 19.7632C31.176 18.8 28.6704 17.3968 27.9504 17.0112C23.1024 14.4704 17.3808 17.688 16.712 23.0336C16.5936 24.16 17.0208 24.632 18.128 24.3856C18.896 24.2208 19.6832 23.9312 20.3584 23.696L20.3712 23.6912L20.3728 23.6928Z"
					fill="white"
				/>
				<path
					d="M34.6224 25.9056C35.0624 26.824 34.6752 27.968 34.3904 28.896C33.8496 30.4512 32.9232 31.8192 31.7088 32.92C31.1072 33.488 30.464 33.9856 29.7264 34.3792C26.7168 36.0592 22.712 36.0176 19.7424 34.2736C18.5168 33.5456 16.8512 32.4848 17.7968 30.8576C18.1488 30.3328 18.6544 29.7392 19.2912 29.816C19.7344 29.8768 20.112 30.344 20.4672 30.6368C21.3872 31.4272 22.4176 31.896 23.6928 32.136C25.6176 32.4784 27.68 31.9088 29.176 30.664C30.3568 29.6688 31.1504 28.32 31.4176 26.7792C31.5136 26.2496 31.5712 25.4976 32.0176 25.2048C32.7552 24.7424 34.1984 25.112 34.616 25.8928L34.6208 25.9024L34.6224 25.9056Z"
					fill="white"
				/>
			</svg>
		)
	}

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
					className="border-soft bg-fill1 hover:bg-fill2 text-fg focus-visible:ring-primary flex h-9 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none">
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
