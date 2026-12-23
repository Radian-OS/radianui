"use client"

import { useEffect, useMemo, useState } from "react"
import { Button } from "@/registry/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuDivider,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuTrigger,
} from "@/registry/ui/dropdown-menu"
import { ChevronDown, Search } from "lucide-react"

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
	{ id: "preview-15", label: "Preview 15: Ondrel Product Planning Landing" },
	{ id: "preview-14", label: "Preview 14: BoardUI Coding Agent Chat" },
	{ id: "preview-13", label: "Preview 13: Spark Pixel Analytics Dashboard" },
	{ id: "preview-11", label: "Preview 11: Compliance & SLA Dashboard" },
	{ id: "preview-07", label: "Preview 07: Brand & Themer Showcase" },
	{ id: "preview-10", label: "Preview 10: AI Chat Interface" },
	{ id: "preview-09", label: "Preview 09: E-Commerce Analytics Dashboard" },
	{ id: "preview-08", label: "Preview 08: SaaS Analytics Dashboard" },
	{ id: "preview-06", label: "Preview 06: AI Swarm & Intelligence" },
	{ id: "preview-05", label: "Preview 05: AgentLab Landing" },
	{ id: "preview-03", label: "Preview 03: Component Showcase" },
	{ id: "preview-02", label: "Preview 02: Analytics Dashboard" },
	{ id: "preview-01", label: "Preview 01: Simple Card" },
]

export default function PagePicker({
	selectedComponent = "preview-09",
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
			return `Sandbox: ${found?.label ?? blockId}`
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

	const filteredSandboxBlocks = useMemo(() => {
		if (!normalizedQuery) return sandboxBlocks
		return sandboxBlocks.filter(
			(b) =>
				b.id.toLowerCase().includes(normalizedQuery) ||
				b.label.toLowerCase().includes(normalizedQuery) ||
				b.category.toLowerCase().includes(normalizedQuery)
		)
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
			<DropdownMenuContent className="w-72 max-w-[calc(100vw-1rem)] p-0">
				<div className="border-border flex items-center gap-1.5 border-b px-2.5 py-2">
					<Search className="text-fg-tertiary size-3.5 shrink-0" />
					<input
						type="text"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						onKeyDown={(e) => e.stopPropagation()}
						placeholder="Filter previews or sandbox blocks..."
						className="text-fg placeholder:text-fg-tertiary w-full bg-transparent text-xs outline-none"
					/>
				</div>
				<div className="max-h-96 overflow-y-auto p-1">
					{filteredPreviews.length > 0 && (
						<>
							<DropdownMenuLabel className="text-fg-tertiary text-[11px] uppercase">
								Themer Previews
							</DropdownMenuLabel>
							{filteredPreviews.map((page) => (
								<DropdownMenuItem
									key={page.id}
									className="max-sm:min-h-10"
									onSelect={() => onSelect?.(page.id)}>
									{page.label}
								</DropdownMenuItem>
							))}
						</>
					)}

					<DropdownMenuDivider />

					<DropdownMenuLabel className="text-fg-tertiary text-[11px] uppercase">
						Sandbox Blocks ({filteredSandboxBlocks.length})
					</DropdownMenuLabel>

					{sandboxError ? (
						<div className="text-fg-tertiary px-2 py-2 text-xs">
							Start <code>radianos-blocks</code> on{" "}
							<code>{BLOCKS_APP_URL}</code> to load sandbox blocks.
						</div>
					) : filteredSandboxBlocks.length === 0 ? (
						<div className="text-fg-tertiary px-2 py-2 text-xs">
							No matching sandbox blocks
						</div>
					) : (
						filteredSandboxBlocks.map((block) => (
							<DropdownMenuItem
								key={block.id}
								className="flex items-center justify-between gap-2 max-sm:min-h-10"
								onSelect={() => onSelect?.(`${SANDBOX_PREFIX}${block.id}`)}>
								<span className="truncate">{block.label}</span>
								<span className="text-fg-tertiary shrink-0 text-[10px]">
									{block.category.replace("-section", "")}
								</span>
							</DropdownMenuItem>
						))
					)}
				</div>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
