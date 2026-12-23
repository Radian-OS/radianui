import fs from "fs-extra"
import path from "path"
import { format as formatCodeWithOxfmt } from "oxfmt"
import { Project, type SourceFile } from "ts-morph"
import { createStyleMap, type StyleMap } from "./utils/create-style-map"
import { transformStyle } from "./utils/transform"

export type RegistryType = "ui" | "component" | "page" | "hook" | "animated"

type RegistryItem = {
	name: string
	description?: string
	dependencies?: string[]
	registryDependencies?: string[]
	files: RegistryFile[]
	type: string
}

type RegistryFile = {
	name: string
	content: string
	type: RegistryType
}

const project = new Project({
	useInMemoryFileSystem: true,
})

// Define constants for file paths and ignored dependencies
const IGNORED_DEPENDENCIES = [
	"react",
	"react-dom",
	"lucide-react",
	"class-variance-authority",
	"next",
]

const REGISTRY_UI_PATH = path.resolve("src/registry/ui")
const REGISTRY_STYLES_PATH = path.resolve("src/registry/styles")
const PUBLIC_STYLES_PATH = path.resolve("public/r/styles")
const DOCS_COMPONENTS_PATH = path.resolve("src/content/docs/components")

let oxfmtConfigPromise: Promise<Record<string, unknown>> | null = null

async function loadOxfmtConfig(): Promise<Record<string, unknown>> {
	const candidates = [
		path.join(process.cwd(), ".oxfmtrc.json"),
		path.join(process.cwd(), "../../.oxfmtrc.json"),
	]
	for (const candidate of candidates) {
		try {
			const raw = await fs.readFile(candidate, "utf8")
			return JSON.parse(raw)
		} catch {
			// Continue
		}
	}
	return {}
}

async function formatGeneratedSource(content: string, filePath: string) {
	oxfmtConfigPromise ??= loadOxfmtConfig()
	const config = await oxfmtConfigPromise
	try {
		const res = await formatCodeWithOxfmt(filePath, content, config)
		return res.code ?? content
	} catch {
		return content
	}
}

/**
 * Extracts the description from a component's MDX documentation frontmatter.
 * Looks up `src/content/docs/components/<componentName>.mdx` and parses the YAML frontmatter.
 */
async function getComponentDescription(
	componentName: string
): Promise<string | undefined> {
	const mdxPath = path.join(DOCS_COMPONENTS_PATH, `${componentName}.mdx`)
	if (!(await fs.pathExists(mdxPath))) return undefined

	const content = await fs.readFile(mdxPath, "utf-8")
	const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/)
	if (!frontmatterMatch) return undefined

	const descriptionMatch = frontmatterMatch[1].match(/^description:\s*(.+)$/m)
	return descriptionMatch?.[1]?.trim()
}

function getSourceFile(filePath: string, content: string): SourceFile {
	return project.createSourceFile(filePath, content, { overwrite: true })
}

/**
 * Extracts external dependencies (npm modules) from transformed component code.
 */
function getDependencyArray(sourceFile: SourceFile): string[] {
	const dependencies = new Set<string>()

	sourceFile.getImportDeclarations().forEach((importDeclaration) => {
		const moduleName = importDeclaration.getModuleSpecifierValue()

		if (
			!moduleName.startsWith("@/") &&
			!moduleName.startsWith("./") &&
			!moduleName.startsWith("../")
		) {
			const baseModule =
				!moduleName.startsWith("@") && moduleName.includes("/")
					? moduleName.split("/")[0]
					: moduleName
			if (!IGNORED_DEPENDENCIES.includes(baseModule)) {
				dependencies.add(baseModule)
			}
		}
	})

	return Array.from(dependencies)
}

/**
 * Extracts registry dependencies (local component imports) from transformed component code.
 */
function getRegistryDependencyArray(
	filePath: string,
	sourceFile: SourceFile
): string[] {
	const registryDependencies = new Set<string>()

	sourceFile.getImportDeclarations().forEach((importDeclaration) => {
		const moduleName = importDeclaration.getModuleSpecifierValue()

		if (IGNORED_DEPENDENCIES.includes(moduleName)) return

		if (
			moduleName.startsWith("@/components/ui/") ||
			moduleName.startsWith("@/registry/ui/") ||
			moduleName.startsWith("./") ||
			moduleName.startsWith("../")
		) {
			const importedPath = path.resolve(path.dirname(filePath), moduleName)
			const importedFile = path
				.basename(importedPath)
				.replace(/\.(tsx?|js)$/, "")
			if (importedFile !== "utils" && importedFile !== "icon-library") {
				registryDependencies.add(importedFile)
			}
		}
	})

	return Array.from(registryDependencies)
}

async function loadStyleMaps(): Promise<Record<string, StyleMap>> {
	const defaultCss = await fs.readFile(
		path.join(REGISTRY_STYLES_PATH, "style-default.css"),
		"utf8"
	)
	const defaultStyleMap = createStyleMap(defaultCss)
	const styleMaps: Record<string, StyleMap> = { default: defaultStyleMap }

	const files = (await fs.readdir(REGISTRY_STYLES_PATH))
		.filter((f) => f.startsWith("style-") && f.endsWith(".css"))
		.sort()

	for (const file of files) {
		const styleName = file.replace(/^style-/, "").replace(/\.css$/, "")
		if (styleName === "default") continue
		const css = await fs.readFile(path.join(REGISTRY_STYLES_PATH, file), "utf8")
		styleMaps[styleName] = {
			...defaultStyleMap,
			...createStyleMap(css),
		}
	}

	return styleMaps
}

/**
 * Generates `<style>.json` registry files directly in memory from `src/registry/ui`
 * and `src/registry/styles/style-*.css` (partial overrides layered on `default`).
 */
async function writeStylesJSON() {
	try {
		await fs.ensureDir(PUBLIC_STYLES_PATH)

		const styleMaps = await loadStyleMaps()
		const uiFiles = (await fs.readdir(REGISTRY_UI_PATH))
			.filter((f) => f.endsWith(".tsx"))
			.sort()

		const componentSources = await Promise.all(
			uiFiles.map(async (fileName) => {
				const filePath = path.join(REGISTRY_UI_PATH, fileName)
				const name = fileName.replace(/\.tsx$/, "")
				const [rawCode, description] = await Promise.all([
					fs.readFile(filePath, "utf8"),
					getComponentDescription(name),
				])
				return { fileName, filePath, name, rawCode, description }
			})
		)

		for (const [styleName, styleMap] of Object.entries(styleMaps)) {
			const componentJSONContent: RegistryItem[] = []

			for (const component of componentSources) {
				const isClientComponent =
					component.rawCode.trim().startsWith('"use client"') ||
					component.rawCode.trim().startsWith("'use client'")

				const styledCode = await transformStyle(component.rawCode, {
					styleMap,
				})
				// Keep <IconSlot> and @/registry/* intact so the CLI can transform icon libraries and aliases.
				let content = await formatGeneratedSource(
					styledCode,
					component.fileName
				)

				if (isClientComponent && !content.trim().startsWith('"use client"')) {
					content = content.replace(/^;?\(?["']use client["']\)?;?\s*/m, "")
					content = `"use client"\n\n${content}`
				}

				const sourceFile = getSourceFile(component.filePath, content)
				const dependencyArray = getDependencyArray(sourceFile)
				const registryDependencyArray = getRegistryDependencyArray(
					component.filePath,
					sourceFile
				)

				componentJSONContent.push({
					name: component.name,
					...(component.description && { description: component.description }),
					files: [
						{
							name: component.fileName,
							content,
							type: "ui",
						},
					],
					...(dependencyArray.length > 0 && { dependencies: dependencyArray }),
					...(registryDependencyArray.length > 0 && {
						registryDependencies: registryDependencyArray,
					}),
					type: "ui",
				})
			}

			const outputPath = path.join(PUBLIC_STYLES_PATH, `${styleName}.json`)
			await fs.writeFile(
				outputPath,
				JSON.stringify(componentJSONContent, null, 2)
			)
			console.log(`Style JSON generated successfully at: ${outputPath}`)
		}
	} catch (error) {
		console.error("Error generating style JSON:", error)
		process.exit(1)
	}
}

await writeStylesJSON()
