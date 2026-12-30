"use client"

import { useEffect, useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import {
	Check,
	ChevronDown,
	ChevronRight,
	Clipboard,
	FileCode2,
	Folder,
	FolderCode,
	FolderOpen,
	Menu,
	Terminal,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button, IconButton } from "@/registry/ui/button"

export interface HighlightedCodeFile {
	path: string
	name: string
	content: string
	highlightedContent: string
}

interface TreeFileNode {
	type: "file"
	name: string
	path: string
	file: HighlightedCodeFile
}

interface TreeFolderNode {
	type: "directory"
	name: string
	path: string
	children: TreeNode[]
}

type TreeNode = TreeFolderNode | TreeFileNode

const REGISTRY_PREFIX = "registry:"

function buildFileTree(files: HighlightedCodeFile[]): {
	nodes: TreeNode[]
	folderPaths: string[]
} {
	const folderMap = new Map<string, TreeFolderNode>()
	const rootNodes: TreeNode[] = []
	const folderPaths: string[] = []

	for (const file of files) {
		const parts = file.path.split("/").filter(Boolean)
		let parentChildren = rootNodes

		for (let i = 0; i < parts.length - 1; i++) {
			const folderPath = parts.slice(0, i + 1).join("/")
			let folder = folderMap.get(folderPath)
			if (!folder) {
				folder = {
					type: "directory",
					name: parts[i],
					path: folderPath,
					children: [],
				}
				folderMap.set(folderPath, folder)
				folderPaths.push(folderPath)
				parentChildren.push(folder)
			}
			parentChildren = folder.children
		}

		parentChildren.push({
			type: "file",
			name: parts[parts.length - 1] ?? file.name,
			path: file.path,
			file,
		})
	}

	return { nodes: rootNodes, folderPaths }
}

function FileTreeList({
	nodes,
	expandedFolders,
	selectedPath,
	onToggleFolder,
	onSelectFile,
	depth = 0,
}: {
	nodes: TreeNode[]
	expandedFolders: Set<string>
	selectedPath: string | null
	onToggleFolder: (folderPath: string) => void
	onSelectFile: (file: HighlightedCodeFile) => void
	depth?: number
}) {
	return (
		<div className="flex flex-col gap-0.5">
			{nodes.map((node) => {
				if (node.type === "directory") {
					const isOpen = expandedFolders.has(node.path)
					return (
						<div key={node.path}>
							<button
								type="button"
								onClick={() => onToggleFolder(node.path)}
								style={{ paddingLeft: `${depth * 12 + 8}px` }}
								className="text-fg-secondary hover:bg-fill1-alpha hover:text-fg flex w-full items-center gap-1.5 rounded-md py-1.5 pr-2 text-left text-xs font-medium transition-colors">
								{isOpen ? (
									<ChevronDown className="text-fg-tertiary size-3.5 shrink-0" />
								) : (
									<ChevronRight className="text-fg-tertiary size-3.5 shrink-0" />
								)}
								{isOpen ? (
									<FolderOpen className="text-fg-tertiary size-3.5 shrink-0" />
								) : (
									<Folder className="text-fg-tertiary size-3.5 shrink-0" />
								)}
								<span className="truncate">{node.name}</span>
							</button>
							{isOpen && (
								<FileTreeList
									nodes={node.children}
									expandedFolders={expandedFolders}
									selectedPath={selectedPath}
									onToggleFolder={onToggleFolder}
									onSelectFile={onSelectFile}
									depth={depth + 1}
								/>
							)}
						</div>
					)
				}

				const isSelected = selectedPath === node.path
				return (
					<button
						key={node.path}
						type="button"
						onClick={() => onSelectFile(node.file)}
						style={{ paddingLeft: `${depth * 12 + 22}px` }}
						className={cn(
							"flex w-full items-center gap-2 rounded-md py-1.5 pr-2 text-left text-xs transition-colors",
							isSelected
								? "bg-fill2 text-fg font-medium"
								: "text-fg-secondary hover:bg-fill1-alpha hover:text-fg"
						)}>
						<FileCode2
							className={cn(
								"size-3.5 shrink-0",
								isSelected ? "text-primary" : "text-fg-tertiary"
							)}
						/>
						<span className="truncate">{node.name}</span>
					</button>
				)
			})}
		</div>
	)
}

export function ThemerCodeView({
	selectedComponent,
}: {
	selectedComponent: string | null
}) {
	const [showLeftBar, setShowLeftBar] = useState(true)
	const [showLeftOverlay, setShowLeftOverlay] = useState(false)
	const [selectedPath, setSelectedPath] = useState<string | null>(null)
	const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set())
	const [copiedCode, setCopiedCode] = useState(false)
	const [copiedCli, setCopiedCli] = useState(false)

	const { data, isLoading, isError } = useQuery<{
		id: string
		files: HighlightedCodeFile[]
	}>({
		queryKey: ["themer-code", selectedComponent],
		enabled: Boolean(selectedComponent),
		staleTime: 1000 * 60 * 5,
		queryFn: async () => {
			const res = await fetch(
				`/api/themer-code?id=${encodeURIComponent(selectedComponent!)}`
			)
			if (!res.ok) {
				throw new Error("Failed to load code")
			}
			return res.json()
		},
	})

	const files = data?.files ?? []
	const { nodes, folderPaths } = useMemo(() => buildFileTree(files), [files])

	useEffect(() => {
		if (files.length > 0) {
			setSelectedPath(files[0].path)
			setExpandedFolders(new Set(folderPaths))
		} else {
			setSelectedPath(null)
		}
	}, [selectedComponent, files, folderPaths])

	const selectedFile = useMemo(
		() => files.find((f) => f.path === selectedPath) ?? files[0] ?? null,
		[files, selectedPath]
	)

	const cliCommand = useMemo(() => {
		if (!selectedComponent?.startsWith(REGISTRY_PREFIX)) return null
		const blockName = selectedComponent
			.slice(REGISTRY_PREFIX.length)
			.split("/")
			.filter(Boolean)
			.pop()
		return blockName ? `pnpm dlx radianui@latest add ${blockName}` : null
	}, [selectedComponent])

	const handleToggleFolder = (folderPath: string) => {
		setExpandedFolders((prev) => {
			const next = new Set(prev)
			if (next.has(folderPath)) {
				next.delete(folderPath)
			} else {
				next.add(folderPath)
			}
			return next
		})
	}

	const handleSelectFile = (file: HighlightedCodeFile) => {
		setSelectedPath(file.path)
		setShowLeftOverlay(false)
	}

	const handleCopyCode = () => {
		if (!selectedFile?.content) return
		navigator.clipboard.writeText(selectedFile.content)
		setCopiedCode(true)
		setTimeout(() => setCopiedCode(false), 1800)
	}

	const handleCopyCli = () => {
		if (!cliCommand) return
		navigator.clipboard.writeText(cliCommand)
		setCopiedCli(true)
		setTimeout(() => setCopiedCli(false), 1800)
	}

	if (isLoading) {
		return (
			<div className="bg-bg flex h-full w-full flex-col overflow-hidden">
				<div className="border-soft-alpha flex h-12 shrink-0 items-center justify-between border-b px-4">
					<div className="bg-fill2 h-4 w-40 animate-pulse rounded" />
					<div className="bg-fill2 h-7 w-16 animate-pulse rounded" />
				</div>
				<div className="flex flex-1 gap-4 p-4">
					<div className="hidden w-56 shrink-0 flex-col gap-2 md:flex">
						<div className="bg-fill2 h-6 w-full animate-pulse rounded" />
						<div className="bg-fill2 h-6 w-4/5 animate-pulse rounded" />
						<div className="bg-fill2 h-6 w-3/4 animate-pulse rounded" />
					</div>
					<div className="flex flex-1 flex-col gap-2.5">
						<div className="bg-fill2 h-4 w-2/3 animate-pulse rounded" />
						<div className="bg-fill2 h-4 w-5/6 animate-pulse rounded" />
						<div className="bg-fill2 h-4 w-1/2 animate-pulse rounded" />
						<div className="bg-fill2 h-4 w-3/4 animate-pulse rounded" />
					</div>
				</div>
			</div>
		)
	}

	if (isError || files.length === 0) {
		return (
			<div className="bg-bg text-fg-secondary flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-sm">
				<FileCode2 className="text-fg-tertiary size-7" />
				<p className="text-fg font-medium">Code preview unavailable</p>
				<p className="max-w-sm text-xs">
					Could not load source files for this selection. Make sure{" "}
					<code>radianos-blocks</code> is running if you selected a registry
					block.
				</p>
			</div>
		)
	}

	return (
		<div
			className="bg-bg relative flex h-full w-full overflow-hidden"
			onClick={() => setShowLeftOverlay(false)}>
			{/* Desktop collapsible file tree sidebar */}
			<aside
				className={cn(
					"border-soft-alpha bg-bg hidden h-full shrink-0 flex-col overflow-hidden border-r transition-all duration-200 md:flex",
					showLeftBar ? "w-64" : "w-0 border-r-0"
				)}>
				<div className="border-soft-alpha text-fg-secondary flex h-12 shrink-0 items-center gap-2 border-b px-4">
					<FolderCode className="size-4 shrink-0" />
					<span className="text-xs font-medium">Files</span>
					<span className="text-fg-tertiary ml-auto text-[11px]">
						{files.length}
					</span>
				</div>
				<div className="flex-1 overflow-y-auto p-2">
					<FileTreeList
						nodes={nodes}
						expandedFolders={expandedFolders}
						selectedPath={selectedFile?.path ?? null}
						onToggleFolder={handleToggleFolder}
						onSelectFile={handleSelectFile}
					/>
				</div>
			</aside>

			{/* Mobile slide-over file tree */}
			<aside
				className={cn(
					"bg-bg border-soft-alpha absolute inset-y-0 left-0 z-30 flex w-64 flex-col border-r transition-transform duration-200 md:hidden",
					showLeftOverlay ? "translate-x-0 shadow-xl" : "-translate-x-full"
				)}
				onClick={(e) => e.stopPropagation()}>
				<div className="border-soft-alpha text-fg-secondary flex h-12 shrink-0 items-center gap-2 border-b px-3">
					<IconButton
						variant="ghost"
						size="xs"
						color="neutral"
						aria-label="Close file tree"
						onClick={() => setShowLeftOverlay(false)}>
						<Menu />
					</IconButton>
					<span className="text-xs font-medium">Files</span>
				</div>
				<div className="flex-1 overflow-y-auto p-2">
					<FileTreeList
						nodes={nodes}
						expandedFolders={expandedFolders}
						selectedPath={selectedFile?.path ?? null}
						onToggleFolder={handleToggleFolder}
						onSelectFile={handleSelectFile}
					/>
				</div>
			</aside>

			{/* Main highlighted code pane */}
			<div className="flex min-w-0 flex-1 flex-col overflow-hidden">
				<div className="border-soft-alpha flex h-12 shrink-0 items-center justify-between gap-2 border-b px-3 sm:px-4">
					<div className="text-fg-secondary flex min-w-0 items-center gap-2">
						<IconButton
							variant="ghost"
							size="xs"
							color="neutral"
							aria-label="Toggle file tree"
							onClick={(e) => {
								e.stopPropagation()
								if (window.innerWidth >= 768) {
									setShowLeftBar((prev) => !prev)
								} else {
									setShowLeftOverlay((prev) => !prev)
								}
							}}>
							<Menu />
						</IconButton>
						<span className="truncate font-mono text-xs">
							{selectedFile?.path}
						</span>
					</div>

					<div className="flex shrink-0 items-center gap-2">
						{cliCommand && (
							<Button
								variant="outline"
								color="neutral"
								size="xs"
								onClick={handleCopyCli}
								className="hidden gap-1.5 font-mono text-[11px] lg:inline-flex"
								title={cliCommand}>
								{copiedCli ? (
									<Check className="text-success-text size-3.5" />
								) : (
									<Terminal className="text-fg-tertiary size-3.5" />
								)}
								<span className="max-w-56 truncate">{cliCommand}</span>
							</Button>
						)}
						<IconButton
							variant="ghost"
							size="xs"
							color="neutral"
							aria-label="Copy code"
							title={copiedCode ? "Copied" : "Copy code"}
							onClick={handleCopyCode}>
							{copiedCode ? (
								<Check className="text-success-text" />
							) : (
								<Clipboard />
							)}
						</IconButton>
					</div>
				</div>

				<div className="min-h-0 flex-1 overflow-auto text-[13px] leading-relaxed">
					{selectedFile && (
						<div
							className="bg-bg min-h-full [&>pre]:min-h-full [&>pre]:text-[13px]"
							dangerouslySetInnerHTML={{
								__html: selectedFile.highlightedContent,
							}}
						/>
					)}
				</div>
			</div>
		</div>
	)
}
