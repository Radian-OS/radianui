import { readFileSync, writeFileSync, unlinkSync } from "node:fs"
import { join } from "node:path"

// Release order for the initial batch. Days are relative to the first merge into main.
const articles = [
	"typescript-7-1-migration",
	"node-js-26-lts-upgrade",
	"nextjs-turbopack-migration",
	"vite-8-rolldown-migration",
	"nextjs-cache-components-use-cache",
	"react-19-3-view-transition",
	"react-useeffectevent-stale-closures",
	"react-fragment-ref-focus",
	"fix-inp-react",
	"nextjs-image-lcp",
	"tailwind-v4-monorepo-source",
	"css-container-queries-card-layout",
	"baseline-browser-support",
	"css-random-function",
	"css-typed-om-computed-style",
	"css-playing-paused-video",
	"tanstack-query-keys-invalidation",
	"playwright-visual-regression",
	"agents-md-repository-instructions",
	"mcp-vs-rest-api",
]

const day = 86_400_000

function parseDate(value: string | undefined) {
	const timestamp = value ? Date.parse(value) : NaN
	if (
		!value ||
		!/^\d{4}-\d{2}-\d{2}$/.test(value) ||
		!Number.isFinite(timestamp) ||
		new Date(timestamp).toISOString().slice(0, 10) !== value
	) {
		throw new Error(`Invalid publication date: ${value}`)
	}
	return timestamp
}

export function publicationPlan(
	startDate: string | undefined,
	buildDate: string | undefined
) {
	const start = parseDate(startDate)
	const today = parseDate(buildDate)
	if (today < start) throw new Error("Build date precedes the release start")
	return articles.map((slug, index) => {
		const offset = index < 2 ? 0 : Math.floor(index / 2) * 7 + (index % 2) * 3
		const publication = start + offset * day
		return {
			slug,
			date: new Date(publication).toISOString().slice(0, 10),
			published: publication <= today,
		}
	})
}

const [mode, startDate, buildDate, directory] = process.argv.slice(2)

if (mode === "due") {
	// Daily cron checks the calendar. Ordinary pushes and manual reruns always build.
	const plan = publicationPlan(startDate, buildDate)
	console.log(plan.some((article) => article.date === buildDate))
} else if (mode === "prepare") {
	if (!directory) throw new Error("Blog content directory is required")
	// Run only on the disposable Docker build copy, before compiling MDX.
	const plan = publicationPlan(startDate, buildDate)
	for (const article of plan) {
		const file = join(directory, `${article.slug}.mdx`)
		const content = readFileSync(file, "utf8")
		if (!article.published) {
			unlinkSync(file)
			continue
		}
		const updated = content
			.replace(/^date: "[^"]+"$/m, `date: "${article.date}"`)
			.replace(
				/^dateModified: "([^"]+)"$/m,
				(_, previous: string) =>
					`dateModified: "${previous > article.date ? previous : article.date}"`
			)
		writeFileSync(file, updated)
	}
	console.log(
		`Published ${plan.filter((article) => article.published).length} of ${plan.length} scheduled articles`
	)
} else if (mode) {
	throw new Error(`Unknown publication mode: ${mode}`)
}
