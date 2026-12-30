import {
	applyMdxPreset,
	type DefaultMDXOptions,
	defineCollections,
	defineConfig,
	defineDocs,
	frontmatterSchema,
} from "fumadocs-mdx/config"
import rehypePrettyCode from "rehype-pretty-code"
import { z } from "zod"
import { transformers } from "@/lib/highlight-code"
import { calculateReadingTime } from "@/lib/reading-time"

const mdxOptions: DefaultMDXOptions = {
	rehypePlugins: (plugins) => {
		plugins.shift()
		plugins.push([
			rehypePrettyCode,
			{
				theme: {
					dark: "github-dark-high-contrast",
					light: "github-light-default",
				},
				transformers,
			},
		])

		return plugins
	},
}

// Docs collection — maps to src/content/docs/**/*.mdx
export const { docs, meta } = defineDocs({
	dir: "src/content/docs",
	docs: {
		schema: z.object({
			...frontmatterSchema.shape,
			apiRef: z.string().optional(),
			seoTitle: z.string().optional(),
			source: z.string().optional(),
			externalSiteRef: z.string().optional(),
			externalSiteName: z.string().optional(),
			customLogo: z.string().optional(),
			links: z
				.object({
					github: z.object({ href: z.string() }).optional(),
					figma: z.object({ href: z.string() }).optional(),
					externalReference: z
						.array(
							z.object({
								label: z.string(),
								href: z.string(),
								icon: z.string().optional(),
							})
						)
						.optional(),
				})
				.optional(),
		}),
	},
})

// Blog collection
export const blog = defineCollections({
	type: "doc",
	dir: "src/content/blog",
	mdxOptions: applyMdxPreset({
		...mdxOptions,
		// Blog images render as regular img elements; CDN availability must not block compilation.
		remarkImageOptions: { external: false },
	}),
	schema: (ctx) =>
		frontmatterSchema
			.extend({
				date: z.coerce.date(),
				dateModified: z.coerce.date().optional(),
				card: z.string().optional(),
				image: z.string().optional(),
				imageDark: z.string().optional(),
				seoImages: z.array(z.string()).optional(),
				img: z.string().optional(),
				readingTime: z.string().optional(),
				lead: z.union([z.string(), z.array(z.string())]).optional(),
				author: z
					.array(
						z.object({
							name: z.string(),
							link: z.string().optional(),
							avatar: z.string().optional(),
							username: z.string().optional(),
						})
					)
					.optional(),
			})
			.transform((data) => ({
				...data,
				readingTime: calculateReadingTime(ctx?.source),
			})),
})

export default defineConfig({ mdxOptions })
