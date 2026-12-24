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
	Award,
	Blocks,
	Briefcase,
	Calendar,
	Check,
	ChevronDown,
	ClipboardList,
	Compass,
	CreditCard,
	FileText,
	HelpCircle,
	Layers,
	LayoutGrid,
	LayoutTemplate,
	LogIn,
	Mail,
	Megaphone,
	Menu,
	MessageSquareQuote,
	PanelBottom,
	Search,
	Settings,
	Sparkles,
	Table2,
	UserPlus,
	type LucideIcon,
} from "lucide-react"

interface PagePickerProps {
	selectedComponent?: string
	onSelect?: (value: string) => void
}

interface SandboxBlockItem {
	id: string
	label: string
	category: string
	previewRoute: string
}

const SANDBOX_PREFIX = "sandbox:"
const BLOCKS_APP_URL = (
	process.env.NEXT_PUBLIC_BLOCKS_URL || "http://localhost:3005"
).replace(/\/$/, "")

const PREVIEW_PAGES = [
	{ id: "preview-01", label: "Preview 01: Alert & Banner Showcase" },
	{ id: "preview-02", label: "Preview 02: AgentLab Landing" },
	{ id: "preview-03", label: "Preview 03: Brand & Themer Showcase" },
	{ id: "preview-04", label: "Preview 04: AI Chat Interface" },
	{ id: "preview-05", label: "Preview 05: Spark Pixel Analytics Dashboard" },
	{ id: "preview-06", label: "Preview 06: BoardUI Coding Agent Chat" },
	{ id: "preview-07", label: "Preview 07: Ondrel Product Planning Landing" },
]

const CATEGORY_META: Record<string, { label: string; icon: LucideIcon }> = {
	"hero-section": { label: "Hero", icon: Sparkles },
	"full-page": { label: "Full Page", icon: LayoutTemplate },
	"navigation-section": { label: "Navigation", icon: Menu },
	"feature-section": { label: "Feature", icon: Layers },
	"pricing-section": { label: "Pricing", icon: CreditCard },
	"cta-section": { label: "CTA", icon: Megaphone },
	"social-proof-section": { label: "Social Proof", icon: Award },
	"testimonial-section": { label: "Testimonial", icon: MessageSquareQuote },
	"faq-section": { label: "FAQ", icon: HelpCircle },
	"footer-section": { label: "Footer", icon: PanelBottom },
	"blog-grid-section": { label: "Blog Grid", icon: LayoutGrid },
	"blog-content-section": { label: "Blog Content", icon: FileText },
	"contact-section": { label: "Contact", icon: Mail },
	"form-section": { label: "Form", icon: ClipboardList },
	"sign-in-section": { label: "Sign In", icon: LogIn },
	"signup-section": { label: "Sign Up", icon: UserPlus },
	"table-section": { label: "Table", icon: Table2 },
	"event-calendar-section": { label: "Calendar", icon: Calendar },
	"setting-section": { label: "Settings", icon: Settings },
	"portfolio-section": { label: "Portfolio", icon: Briefcase },
	"guided-tour-section": { label: "Guided Tour", icon: Compass },
	"welcome-screen-section": { label: "Welcome Screen", icon: Sparkles },
	"other-sections": { label: "Other", icon: Blocks },
}

const UPPERCASE_WORDS = new Set(["cta", "faq", "ai", "ui", "sla"])

function formatTitle(raw: string) {
	return raw
		.replace(/-sections?$/, "")
		.split("-")
		.filter(Boolean)
		.map((part) =>
			UPPERCASE_WORDS.has(part.toLowerCase())
				? part.toUpperCase()
				: part.charAt(0).toUpperCase() + part.slice(1)
		)
		.join(" ")
}

function getCategoryMeta(category: string): {
	label: string
	icon: LucideIcon
} {
	return (
		CATEGORY_META[category] ?? {
			label: formatTitle(category),
			icon: Blocks,
		}
	)
}

export default function PagePicker({
	selectedComponent = "preview-03",
	onSelect,
}: PagePickerProps) {
	const [sandboxBlocks, setSandboxBlocks] = useState<SandboxBlockItem[]>([])
	const [sandboxError, setSandboxError] = useState(false)
	const [query, setQuery] = useState("")

	useEffect(() => {
		let cancelled = false
		fetch(`${BLOCKS_APP_URL}/api/sandbox/blocks`)
			.then((res) => {
				if (!res.ok) throw new Error("Failed to load sandbox blocks")
				return res.json()
			})
			.then((data) => {
				if (!cancelled && Array.isArray(data?.blocks)) {
					setSandboxBlocks(data.blocks)
					setSandboxError(false)
				}
			})
			.catch(() => {
				if (!cancelled) {
					setSandboxError(true)
				}
			})

		return () => {
			cancelled = true
		}
	}, [])

	const currentLabel = useMemo(() => {
		if (selectedComponent.startsWith(SANDBOX_PREFIX)) {
			const blockId = selectedComponent.slice(SANDBOX_PREFIX.length)
			const found = sandboxBlocks.find((b) => b.id === blockId)
			return formatTitle(found?.label ?? blockId)
		}
		return (
			PREVIEW_PAGES.find((p) => p.id === selectedComponent)?.label.split(
				": "
			)[1] ?? "Choose a preview"
		)
	}, [selectedComponent, sandboxBlocks])

	const normalizedQuery = query.trim().toLowerCase()

	const filteredPreviews = useMemo(() => {
		if (!normalizedQuery) return PREVIEW_PAGES
		return PREVIEW_PAGES.filter(
			(p) =>
				p.label.toLowerCase().includes(normalizedQuery) ||
				p.id.toLowerCase().includes(normalizedQuery)
		)
	}, [normalizedQuery])

	const groupedSandboxCategories = useMemo(() => {
		const map = new Map<string, SandboxBlockItem[]>()
		for (const block of sandboxBlocks) {
			const existing = map.get(block.category)
			if (existing) {
				existing.push(block)
			} else {
				map.set(block.category, [block])
			}
		}

		return Array.from(map.entries())
			.map(([category, items]) => ({
				category,
				...getCategoryMeta(category),
				items: [...items].sort((a, b) =>
					a.id.localeCompare(b.id, undefined, { numeric: true })
				),
			}))
			.sort((a, b) => a.label.localeCompare(b.label))
	}, [sandboxBlocks])

	const filteredSandboxBlocks = useMemo(() => {
		if (!normalizedQuery) return sandboxBlocks
		return sandboxBlocks
			.filter(
				(b) =>
					b.id.toLowerCase().includes(normalizedQuery) ||
					b.label.toLowerCase().includes(normalizedQuery) ||
					formatTitle(b.label).toLowerCase().includes(normalizedQuery) ||
					getCategoryMeta(b.category)
						.label.toLowerCase()
						.includes(normalizedQuery)
			)
			.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }))
	}, [normalizedQuery, sandboxBlocks])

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
						Sandbox Blocks
					</DropdownMenuLabel>

					{sandboxError ? (
						<div className="text-fg-tertiary px-2 py-2 text-xs">
							Start <code>radianos-blocks</code> on{" "}
							<code>{BLOCKS_APP_URL}</code> to load sandbox blocks.
						</div>
					) : normalizedQuery ? (
						filteredSandboxBlocks.length === 0 ? (
							<div className="text-fg-tertiary px-2 py-2 text-xs">
								No matching sandbox blocks
							</div>
						) : (
							filteredSandboxBlocks.map((block) => {
								const value = `${SANDBOX_PREFIX}${block.id}`
								const isActive = selectedComponent === value
								const meta = getCategoryMeta(block.category)
								const Icon = meta.icon
								return (
									<DropdownMenuItem
										key={block.id}
										className="gap-2 max-sm:min-h-10"
										onSelect={() => onSelect?.(value)}>
										<Icon className="text-fg-tertiary size-4 shrink-0" />
										<span className="min-w-0 flex-1 truncate">
											{formatTitle(block.label)}
										</span>
										<span className="text-fg-tertiary shrink-0 text-[11px]">
											{meta.label}
										</span>
										{isActive && (
											<Check className="text-primary size-3.5 shrink-0" />
										)}
									</DropdownMenuItem>
								)
							})
						)
					) : groupedSandboxCategories.length === 0 ? (
						<div className="text-fg-tertiary px-2 py-2 text-xs">
							Loading sandbox blocks...
						</div>
					) : (
						groupedSandboxCategories.map((group) => {
							const GroupIcon = group.icon
							const hasActiveChild = group.items.some(
								(item) => `${SANDBOX_PREFIX}${item.id}` === selectedComponent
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
									<DropdownMenuSubContent className="max-h-80 w-48 overflow-x-hidden overflow-y-auto p-1.5">
										{group.items.map((block) => {
											const value = `${SANDBOX_PREFIX}${block.id}`
											const isActive = selectedComponent === value
											return (
												<DropdownMenuItem
													key={block.id}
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
