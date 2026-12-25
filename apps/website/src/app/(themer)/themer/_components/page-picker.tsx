"use client"

import { useEffect, useMemo, useState } from "react"
import { Button } from "@/registry/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuDivider,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from "@/registry/ui/dropdown-menu"
import {
	AppWindow,
	Blocks,
	Check,
	ChevronDown,
	KeyRound,
	LockKeyhole,
	LogIn,
	MailCheck,
	Menu,
	PanelBottom,
	PanelLeft,
	Search,
	ShieldCheck,
	UserPlus,
	Workflow,
	type LucideIcon,
} from "lucide-react"

interface PagePickerProps {
	selectedComponent?: string
	onSelect?: (value: string) => void
}

interface RegistryBlockItem {
	id: string
	label: string
	title?: string
	category: string
	categoryTitle?: string
	primaryCategory?: string
	previewRoute: string
}

const REGISTRY_PREFIX = "registry:"
const BLOCKS_APP_URL = (
	process.env.NEXT_PUBLIC_BLOCKS_URL || "http://localhost:3005"
).replace(/\/$/, "")

const PREVIEW_PAGES = [
	{ id: "preview-02", label: "Preview 02: AgentLab Landing" },
	{ id: "preview-03", label: "Preview 03: Brand & Themer Showcase" },
	{ id: "preview-04", label: "Preview 04: AI Chat Interface" },
	{ id: "preview-05", label: "Preview 05: Spark Pixel Analytics Dashboard" },
	{ id: "preview-06", label: "Preview 06: BoardUI Coding Agent Chat" },
	{ id: "preview-07", label: "Preview 07: Ondrel Product Planning Landing" },
]

const CATEGORY_ICONS: Record<string, LucideIcon> = {
	"sign-in": LogIn,
	"sign-up": UserPlus,
	verification: ShieldCheck,
	"new-password": KeyRound,
	"reset-password": LockKeyhole,
	"reset-email-sent": MailCheck,
	sidebar: PanelLeft,
	flow: Workflow,
	navigation: Menu,
	footer: PanelBottom,
}

const UPPERCASE_WORDS = new Set(["cta", "faq", "ai", "ui", "sla"])

function formatTitle(raw: string) {
	return raw
		.split("-")
		.filter(Boolean)
		.map((part) =>
			UPPERCASE_WORDS.has(part.toLowerCase())
				? part.toUpperCase()
				: part.charAt(0).toUpperCase() + part.slice(1)
		)
		.join(" ")
}

function getCategoryIcon(category: string): LucideIcon {
	return CATEGORY_ICONS[category] ?? Blocks
}

export default function PagePicker({
	selectedComponent = "preview-03",
	onSelect,
}: PagePickerProps) {
	const [registryBlocks, setRegistryBlocks] = useState<RegistryBlockItem[]>([])
	const [blocksError, setBlocksError] = useState(false)
	const [query, setQuery] = useState("")

	useEffect(() => {
		let cancelled = false
		fetch(`${BLOCKS_APP_URL}/api/registry/blocks`)
			.then((res) => {
				if (!res.ok) throw new Error("Failed to load registry blocks")
				return res.json()
			})
			.then((data) => {
				if (!cancelled && Array.isArray(data?.blocks)) {
					setRegistryBlocks(data.blocks)
					setBlocksError(false)
				}
			})
			.catch(() => {
				if (!cancelled) {
					setBlocksError(true)
				}
			})

		return () => {
			cancelled = true
		}
	}, [])

	const currentLabel = useMemo(() => {
		if (selectedComponent.startsWith(REGISTRY_PREFIX)) {
			const route = selectedComponent.slice(REGISTRY_PREFIX.length)
			const found = registryBlocks.find((b) => b.previewRoute === route)
			if (found) return formatTitle(found.label)
			const fallbackId = route.split("/").filter(Boolean).pop() ?? route
			return formatTitle(fallbackId)
		}
		return (
			PREVIEW_PAGES.find((p) => p.id === selectedComponent)?.label.split(
				": "
			)[1] ?? "Choose a preview"
		)
	}, [selectedComponent, registryBlocks])

	const normalizedQuery = query.trim().toLowerCase()

	const filteredPreviews = useMemo(() => {
		if (!normalizedQuery) return PREVIEW_PAGES
		return PREVIEW_PAGES.filter(
			(p) =>
				p.label.toLowerCase().includes(normalizedQuery) ||
				p.id.toLowerCase().includes(normalizedQuery)
		)
	}, [normalizedQuery])

	const groupedRegistryCategories = useMemo(() => {
		const map = new Map<
			string,
			{ label: string; icon: LucideIcon; items: RegistryBlockItem[] }
		>()
		for (const block of registryBlocks) {
			const existing = map.get(block.category)
			if (existing) {
				existing.items.push(block)
			} else {
				map.set(block.category, {
					label: block.categoryTitle ?? formatTitle(block.category),
					icon: getCategoryIcon(block.category),
					items: [block],
				})
			}
		}

		return Array.from(map.entries())
			.map(([category, group]) => ({
				category,
				label: group.label,
				icon: group.icon,
				items: [...group.items].sort((a, b) =>
					a.id.localeCompare(b.id, undefined, { numeric: true })
				),
			}))
			.sort((a, b) => a.label.localeCompare(b.label))
	}, [registryBlocks])

	const filteredRegistryBlocks = useMemo(() => {
		if (!normalizedQuery) return registryBlocks
		return registryBlocks
			.filter(
				(b) =>
					b.id.toLowerCase().includes(normalizedQuery) ||
					b.label.toLowerCase().includes(normalizedQuery) ||
					formatTitle(b.label).toLowerCase().includes(normalizedQuery) ||
					(b.title?.toLowerCase().includes(normalizedQuery) ?? false) ||
					(b.categoryTitle?.toLowerCase().includes(normalizedQuery) ?? false) ||
					b.category.toLowerCase().includes(normalizedQuery)
			)
			.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }))
	}, [normalizedQuery, registryBlocks])

	return (
		<DropdownMenu onOpenChange={(open) => !open && setQuery("")}>
			<DropdownMenuTrigger asChild>
				<Button
					size="xs"
					variant="outline"
					color="neutral"
					className="max-w-52 min-w-0 justify-between select-none max-sm:h-9 max-sm:px-3 max-sm:text-sm max-sm:[&>svg]:size-5"
					title={currentLabel}>
					<span className="truncate">{currentLabel}</span>{" "}
					<ChevronDown className="text-fg-secondary shrink-0" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				align="start"
				className="w-64 max-w-[calc(100vw-1rem)] p-0">
				<div className="border-border flex items-center gap-2 border-b px-2.5 py-2">
					<Search className="text-fg-tertiary size-3.5 shrink-0" />
					<input
						type="text"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						onKeyDown={(e) => e.stopPropagation()}
						placeholder="Search previews or blocks..."
						className="text-fg placeholder:text-fg-tertiary w-full bg-transparent text-xs outline-none"
					/>
				</div>
				<div className="max-h-96 overflow-x-hidden overflow-y-auto p-1.5">
					{filteredPreviews.length > 0 && (
						<>
							<DropdownMenuLabel className="text-fg-tertiary px-2 py-1 text-[11px] font-medium uppercase">
								Previews
							</DropdownMenuLabel>
							{filteredPreviews.map((page) => {
								const shortLabel = page.label.split(": ")[1] ?? page.label
								const isActive = selectedComponent === page.id
								return (
									<DropdownMenuItem
										key={page.id}
										className="gap-2 max-sm:min-h-10"
										onSelect={() => onSelect?.(page.id)}>
										<AppWindow className="text-fg-tertiary size-4 shrink-0" />
										<span className="min-w-0 flex-1 truncate">
											{shortLabel}
										</span>
										{isActive && (
											<Check className="text-primary size-3.5 shrink-0" />
										)}
									</DropdownMenuItem>
								)
							})}
						</>
					)}

					<DropdownMenuDivider />

					<DropdownMenuLabel className="text-fg-tertiary px-2 py-1 text-[11px] font-medium uppercase">
						Blocks
					</DropdownMenuLabel>

					{blocksError ? (
						<div className="text-fg-tertiary px-2 py-2 text-xs">
							Start <code>radianos-blocks</code> on{" "}
							<code>{BLOCKS_APP_URL}</code> to load blocks.
						</div>
					) : normalizedQuery ? (
						filteredRegistryBlocks.length === 0 ? (
							<div className="text-fg-tertiary px-2 py-2 text-xs">
								No matching blocks
							</div>
						) : (
							filteredRegistryBlocks.map((block) => {
								const value = `${REGISTRY_PREFIX}${block.previewRoute}`
								const isActive = selectedComponent === value
								const Icon = getCategoryIcon(block.category)
								return (
									<DropdownMenuItem
										key={block.id}
										title={block.title}
										className="gap-2 max-sm:min-h-10"
										onSelect={() => onSelect?.(value)}>
										<Icon className="text-fg-tertiary size-4 shrink-0" />
										<span className="min-w-0 flex-1 truncate">
											{formatTitle(block.label)}
										</span>
										<span className="text-fg-tertiary shrink-0 text-[11px]">
											{block.categoryTitle ?? formatTitle(block.category)}
										</span>
										{isActive && (
											<Check className="text-primary size-3.5 shrink-0" />
										)}
									</DropdownMenuItem>
								)
							})
						)
					) : groupedRegistryCategories.length === 0 ? (
						<div className="text-fg-tertiary px-2 py-2 text-xs">
							Loading blocks...
						</div>
					) : (
						groupedRegistryCategories.map((group) => {
							const GroupIcon = group.icon
							const hasActiveChild = group.items.some(
								(item) =>
									`${REGISTRY_PREFIX}${item.previewRoute}` === selectedComponent
							)

							return (
								<DropdownMenuSub key={group.category}>
									<DropdownMenuSubTrigger className="gap-2 max-sm:min-h-10">
										<GroupIcon className="text-fg-tertiary size-4 shrink-0" />
										<span className="min-w-0 flex-1 truncate">
											{group.label}
										</span>
										<span className="text-fg-tertiary text-[11px]">
											{group.items.length}
										</span>
										{hasActiveChild && (
											<span className="bg-primary size-1.5 shrink-0 rounded-full" />
										)}
									</DropdownMenuSubTrigger>
									<DropdownMenuSubContent className="max-h-80 w-52 overflow-x-hidden overflow-y-auto p-1.5">
										{group.items.map((block) => {
											const value = `${REGISTRY_PREFIX}${block.previewRoute}`
											const isActive = selectedComponent === value
											return (
												<DropdownMenuItem
													key={block.id}
													title={block.title}
													className="gap-2 max-sm:min-h-10"
													onSelect={() => onSelect?.(value)}>
													<GroupIcon className="text-fg-tertiary size-4 shrink-0" />
													<span className="min-w-0 flex-1 truncate">
														{formatTitle(block.label)}
													</span>
													{isActive && (
														<Check className="text-primary size-3.5 shrink-0" />
													)}
												</DropdownMenuItem>
											)
										})}
									</DropdownMenuSubContent>
								</DropdownMenuSub>
							)
						})
					)}
				</div>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
