import fs from "fs/promises"
import path from "path"
import { NextResponse } from "next/server"
import { highlightCode } from "@/lib/highlight-code"
import { Index } from "@/registry/blocks-example"

const REGISTRY_PREFIX = "registry:"
const BLOCKS_APP_URL = (
	process.env.NEXT_PUBLIC_BLOCKS_URL || "http://localhost:3005"
).replace(/\/$/, "")

interface RawCodeFile {
	path: string
	name: string
	content: string
}

const SUPPORTED_LANGS = new Set([
	"tsx",
	"ts",
	"jsx",
	"js",
	"css",
	"json",
	"html",
	"md",
	"mdx",
	"bash",
	"sh",
])

function getLanguageFromPath(filePath: string): string {
	const ext = filePath.split(".").pop()?.toLowerCase() ?? "tsx"
	return SUPPORTED_LANGS.has(ext) ? ext : "tsx"
}

function rewriteLocalImports(source: string): string {
	return source
		.replace(/from\s+(["'])@\/registry\/ui\//g, "from $1@/components/ui/")
		.replace(
			/from\s+(["'])@\/registry\/icon\/icon-library\1/g,
			"from $1@/components/icon-library$1"
		)
}

async function loadLocalPreviewFiles(
	id: string
): Promise<RawCodeFile[] | null> {
	const item = Index[id]
	if (!item || !item.files?.length) return null

	const srcRoot = path.join(process.cwd(), "src")
	const blockPrefix = path.join("registry", "blocks-example", id)
	const results: RawCodeFile[] = []

	for (const file of item.files) {
		const normalized = file.path.replace(/\\/g, "/")
		const absolutePath = path.join(srcRoot, normalized)

		try {
			const raw = await fs.readFile(absolutePath, "utf-8")
			const relInsideBlock = path
				.relative(path.join(srcRoot, blockPrefix), absolutePath)
				.replace(/\\/g, "/")

			const virtualPath =
				file.type === "page"
					? `app/${id}/${relInsideBlock}`
					: relInsideBlock.startsWith("components/")
						? relInsideBlock
						: `components/${relInsideBlock}`

			results.push({
				path: virtualPath,
				name: path.basename(virtualPath),
				content: rewriteLocalImports(raw),
			})
		} catch {
			// Skip unreadable files
		}
	}

	return results.length > 0 ? results : null
}

async function loadRemoteRegistryFiles(
	route: string
): Promise<RawCodeFile[] | null> {
	const blockName = route.split("/").filter(Boolean).pop()
	if (!blockName) return null

	const res = await fetch(
		`${BLOCKS_APP_URL}/api/registry/blocks/${encodeURIComponent(blockName)}`,
		{ cache: "no-store" }
	)

	if (!res.ok) return null
	const data = (await res.json()) as { files?: RawCodeFile[] }
	if (!Array.isArray(data?.files) || data.files.length === 0) return null

	return data.files
}

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url)
	const id = searchParams.get("id")?.trim()

	if (!id) {
		return NextResponse.json(
			{ error: "Missing id query parameter" },
			{ status: 400 }
		)
	}

	try {
		let rawFiles: RawCodeFile[] | null = null

		if (id.startsWith(REGISTRY_PREFIX)) {
			const route = id.slice(REGISTRY_PREFIX.length)
			rawFiles = await loadRemoteRegistryFiles(route)
		} else {
			rawFiles = await loadLocalPreviewFiles(id)
		}

		if (!rawFiles || rawFiles.length === 0) {
			return NextResponse.json(
				{ error: "Code files not found for this preview" },
				{ status: 404 }
			)
		}

		// Sort so app/ files come first, then components/, then hooks/
		const sortedFiles = [...rawFiles].sort((a, b) => {
			const rank = (p: string) =>
				p.startsWith("app/") ? 0 : p.startsWith("components/") ? 1 : 2
			const diff = rank(a.path) - rank(b.path)
			if (diff !== 0) return diff
			return a.path.localeCompare(b.path)
		})

		const files = await Promise.all(
			sortedFiles.map(async (file) => ({
				path: file.path,
				name: file.name,
				content: file.content,
				highlightedContent: await highlightCode(
					file.content,
					getLanguageFromPath(file.path)
				),
			}))
		)

		return NextResponse.json({ id, files })
	} catch (err) {
		console.error("Error loading themer code:", err)
		return NextResponse.json(
			{ error: "Failed to load code files" },
			{ status: 500 }
		)
	}
}
