import type { ReactNode } from "react"
import { Button } from "@/registry/ui/button"
import { useThemerPickerPlacement } from "./themer-picker-placement"
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandItem,
	CommandList,
} from "@/registry/ui/command"
import { CommandInput as CmdkInput } from "cmdk"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { Check, Search } from "lucide-react"
import {
	isThemerBrandPreset,
	useThemerBrandPresets,
} from "@/lib/themer-brand-presets"
import type { BrandPreset } from "@/lib/themer-brand-presets-data"
import {
	GoogleIcon,
	NotionIcon,
	RadianIcon,
	SpotifyIcon,
	AppleIcon,
	XIcon,
} from "./icons"

function BrandFavicon({ domain }: { domain: string }) {
	return (
		<img
			src={`https://www.google.com/s2/favicons?sz=32&domain=${domain}`}
			alt=""
			width={16}
			height={16}
		/>
	)
}

export function PrebuiltThemeIcon() {
	return (
		<span
			aria-hidden="true"
			className="border-soft bg-fill1-alpha grid size-5 shrink-0 grid-cols-2 grid-rows-2 gap-[2.5px] rounded-[4px] border p-[2.5px]">
			<span className="bg-error rounded-[1.5px]" />
			<span className="bg-error-text rounded-[1.5px]" />
			<span className="bg-error-border rounded-[1.5px]" />
			<span className="bg-fg-secondary rounded-full" />
		</span>
	)
}

export const THEMER_PRESET_GROUPS = [
	{
		group: "Popular Brands",
		presets: [
			{ icon: <RadianIcon />, title: "Radian Default", value: "radian" },
			{
				icon: <GoogleIcon />,
				title: "Google",
				value: "google",
			},
			{
				icon: <BrandFavicon domain="wise.com" />,
				title: "Wise",
				value: "wise",
			},
			{
				icon: <SpotifyIcon />,
				title: "Spotify",
				value: "spotify",
			},
			{
				icon: <NotionIcon />,
				title: "Notion",
				value: "notion",
			},
			{
				icon: <AppleIcon />,
				title: "Apple",
				value: "apple",
			},
			{
				icon: <BrandFavicon domain="airbnb.com" />,
				title: "Airbnb",
				value: "airbnb",
			},
			{
				icon: <BrandFavicon domain="uber.com" />,
				title: "Uber",
				value: "uber",
			},
			{
				icon: <XIcon />,
				title: "X (Twitter)",
				value: "x",
			},
		],
	},
	{
		group: "Pre Built Themes",
		presets: [
			{ icon: <PrebuiltThemeIcon />, title: "Sera", value: "sera" },
			{ icon: <PrebuiltThemeIcon />, title: "Mivona", value: "mivona" },
			{ icon: <PrebuiltThemeIcon />, title: "Debcon", value: "debcon" },
			{ icon: <PrebuiltThemeIcon />, title: "Solara", value: "solara" },
			{ icon: <PrebuiltThemeIcon />, title: "Rivo", value: "rivo" },
			{ icon: <PrebuiltThemeIcon />, title: "Avexis", value: "avexis" },
			{ icon: <PrebuiltThemeIcon />, title: "Nexoria", value: "nexoria" },
			{ icon: <PrebuiltThemeIcon />, title: "Nomi", value: "nomi" },
			{ icon: <PrebuiltThemeIcon />, title: "Avenzo", value: "avenzo" },
			{ icon: <PrebuiltThemeIcon />, title: "Xavion", value: "xavion" },
			{ icon: <PrebuiltThemeIcon />, title: "Qubio", value: "qubio" },
		],
	},
] as const

function CommandInput() {
	return (
		<div
			data-slot="command-input-wrapper"
			className="flex h-11 items-center gap-2 border-b px-3.5 py-3">
			<Search className="text-fg-tertiary size-5 shrink-0" />
			<CmdkInput
				placeholder="Search presets"
				data-slot="command-input"
				className="placeholder:text-fg-tertiary flex h-11 w-full rounded-md bg-transparent text-sm font-normal outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
			/>
		</div>
	)
}

export default function PresetPicker({
	value,
	onValueChange,
	trigger,
}: {
	value?: string
	onValueChange?: (id: BrandPreset) => void
	trigger?: ReactNode
} = {}) {
	const placement = useThemerPickerPlacement("start", 20)
	const { activeBrand: storeActiveBrand, applyBrand } = useThemerBrandPresets()
	const activeBrand = onValueChange ? value : storeActiveBrand
	const handleSelect = (id: string) => {
		if (!isThemerBrandPreset(id)) return
		if (onValueChange) {
			onValueChange(id)
		} else {
			applyBrand(id)
		}
	}

	return (
		<Popover>
			<PopoverTrigger asChild>
				{trigger ?? (
					<Button
						size="lg"
						variant="soft"
						color="neutral"
						className="bg-fill1-alpha w-full justify-between rounded-[10px] p-3 select-none">
						<span className="font-medium">Theme</span>
						<span className="text-fg-tertiary">
							{THEMER_PRESET_GROUPS.flatMap(({ presets }) => [...presets]).find(
								({ value }) => value === activeBrand
							)?.title ?? "Custom"}
						</span>
					</Button>
				)}
			</PopoverTrigger>
			<PopoverContent
				{...placement}
				className="w-[280px] max-w-[calc(100vw-1.5rem)] rounded-lg p-0 shadow-sm">
				<Command className="border-0 p-0">
					<CommandInput />
					<CommandList className="max-h-none overflow-visible">
						<CommandEmpty>No preset found.</CommandEmpty>
						<ScrollArea className="h-[min(30rem,max(8rem,calc(var(--radix-popover-content-available-height)-3rem)))]">
							{THEMER_PRESET_GROUPS.map((group) => (
								<CommandGroup heading={group.group} key={group.group}>
									{group.presets.map((preset) => (
										<CommandItem
											key={preset.value}
											value={preset.title}
											disabled={!isThemerBrandPreset(preset.value)}
											onSelect={() => handleSelect(preset.value)}>
											{preset.icon}
											<span>{preset.title}</span>
											{activeBrand === preset.value && (
												<Check
													className="text-fg-tertiary ml-auto"
													aria-label="Current preset"
												/>
											)}
										</CommandItem>
									))}
								</CommandGroup>
							))}
						</ScrollArea>
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	)
}
