import type { JsonLdObject } from "@/components/seo/json-ld"
import { websiteMetadata } from "@/config/website-metadata-config"

const configuredSiteUrl =
	websiteMetadata.url ||
	process.env.NEXT_PUBLIC_WEBSITE_URL ||
	"https://radianui.com"

export const siteUrl = configuredSiteUrl.replace(/\/+$/, "")
export const organizationId = `${siteUrl}/#organization`
export const websiteId = `${siteUrl}/#website`

export function absoluteUrl(path = "/") {
	return new URL(path, `${siteUrl}/`).toString()
}

export function getPublisherSchema(): JsonLdObject {
	return {
		"@type": "Organization",
		"@id": organizationId,
		name: websiteMetadata.organizationName,
		alternateName: websiteMetadata.name,
		url: absoluteUrl("/"),
		logo: {
			"@type": "ImageObject",
			url: absoluteUrl("/android-chrome-192x192.png"),
			width: 192,
			height: 192,
		},
	}
}

export function getBreadcrumbSchema(
	items: Array<{ name: string; item?: string }>
): JsonLdObject {
	return {
		"@type": "BreadcrumbList",
		itemListElement: items.map(({ name, item }, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name,
			...(item ? { item } : {}),
		})),
	}
}

export function getHomepageStructuredData(): JsonLdObject {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Organization",
				"@id": organizationId,
				name: websiteMetadata.organizationName,
				alternateName: websiteMetadata.name,
				url: absoluteUrl("/"),
				logo: {
					"@type": "ImageObject",
					url: absoluteUrl("/android-chrome-192x192.png"),
					width: 192,
					height: 192,
				},
				sameAs: [
					"https://github.com/Radian-os/radianui",
					"https://x.com/radian_os",
					"https://www.youtube.com/@RadianOS",
				],
			},
			{
				"@type": "WebSite",
				"@id": websiteId,
				name: websiteMetadata.name,
				alternateName: "Radian UI",
				url: absoluteUrl("/"),
				publisher: { "@id": organizationId },
				inLanguage: "en",
			},
			{
				"@type": "SoftwareSourceCode",
				"@id": `${siteUrl}/#software`,
				name: websiteMetadata.name,
				description:
					"Open-source React component library and design system built with Tailwind CSS.",
				url: absoluteUrl("/"),
				codeRepository: "https://github.com/Radian-os/radianui",
				programmingLanguage: ["TypeScript", "JavaScript"],
				runtimePlatform: ["React", "Next.js", "Web"],
				license: "https://github.com/Radian-os/radianui/blob/main/LICENSE.md",
				isAccessibleForFree: true,
				author: { "@id": organizationId },
			},
		],
	}
}

export function getFaqPageStructuredData(
	items: Array<{ question: string; answer: string }>
): JsonLdObject {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.answer,
			},
		})),
	}
}

export function getResourceCollectionStructuredData({
	path,
	name,
	description,
	image,
	imageWidth,
	imageHeight,
	breadcrumbName,
	imageGallery = false,
}: {
	path: string
	name: string
	description: string
	image: string
	imageWidth: number
	imageHeight: number
	breadcrumbName: string
	imageGallery?: boolean
}): JsonLdObject {
	const url = absoluteUrl(path)

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": imageGallery
					? ["CollectionPage", "ImageGallery"]
					: "CollectionPage",
				"@id": `${url}#collection`,
				name,
				description,
				url,
				isAccessibleForFree: true,
				publisher: getPublisherSchema(),
				isPartOf: { "@id": websiteId },
				primaryImageOfPage: {
					"@type": "ImageObject",
					url: image,
					width: imageWidth,
					height: imageHeight,
				},
				inLanguage: "en",
			},
			getBreadcrumbSchema([
				{ name: "Home", item: absoluteUrl("/") },
				{
					name: "Resources",
					item: absoluteUrl("/docs/getting-started/resources"),
				},
				{ name: breadcrumbName },
			]),
		],
	}
}

export function getDocStructuredData({
	title,
	description,
	url,
}: {
	title: string
	description: string
	url: string
}): JsonLdObject {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "TechArticle",
				"@id": `${url}#article`,
				headline: title,
				description,
				url,
				mainEntityOfPage: {
					"@type": "WebPage",
					"@id": url,
				},
				publisher: getPublisherSchema(),
				inLanguage: "en",
			},
			getBreadcrumbSchema([
				{ name: "Home", item: absoluteUrl("/") },
				{
					name: "Documentation",
					item: absoluteUrl("/docs/getting-started/introduction"),
				},
				{ name: title },
			]),
		],
	}
}

export function getAvatarResourceStructuredData(): JsonLdObject {
	const url = absoluteUrl("/resources/avatar")
	const description =
		"A free collection of production-ready UI avatars for React, Figma, dashboards, and design systems."

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": ["CollectionPage", "ImageGallery"],
				"@id": `${url}#collection`,
				name: "Free UI Avatar Pack for React and Figma",
				description,
				url,
				isAccessibleForFree: true,
				publisher: getPublisherSchema(),
				primaryImageOfPage: {
					"@type": "ImageObject",
					url: absoluteUrl("/avatar/header-2.jpg"),
				},
				inLanguage: "en",
			},
			getBreadcrumbSchema([
				{ name: "Home", item: absoluteUrl("/") },
				{
					name: "Resources",
					item: absoluteUrl("/docs/getting-started/resources"),
				},
				{ name: "UI Avatars" },
			]),
		],
	}
}

export function getFlagsResourceStructuredData(): JsonLdObject {
	const url = absoluteUrl("/resources/flags")
	const description =
		"Browse 250+ national flags of the world with names and ISO codes. Install the React npm package or download flag icons as SVG and PNG for Figma."

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": ["CollectionPage", "ImageGallery"],
				"@id": `${url}#collection`,
				name: "All Country Flags – SVG, PNG & React Icons",
				description,
				url,
				keywords:
					"country flags, flags of the world, all country flags, national flags, flag icons, flag PNG, flag images, world flags with names, flags for maps, flag design, React flag icons, country flag npm package, country flags for designers, country flags for developers",
				isAccessibleForFree: true,
				publisher: getPublisherSchema(),
				isPartOf: { "@id": websiteId },
				primaryImageOfPage: {
					"@type": "ImageObject",
					url: absoluteUrl("/media/assets-page/flags-light.png"),
					width: 664,
					height: 418,
				},
				inLanguage: "en",
			},
			getBreadcrumbSchema([
				{ name: "Home", item: absoluteUrl("/") },
				{
					name: "Resources",
					item: absoluteUrl("/docs/getting-started/resources"),
				},
				{ name: "Country Flags" },
			]),
		],
	}
}

export function getFlagImageStructuredData({
	name,
	url,
	image,
}: {
	name: string
	url: string
	image: string
}): JsonLdObject {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "ImageObject",
				"@id": `${url}#image`,
				name: `${name} Flag`,
				caption: `${name} flag icon available in SVG and PNG formats.`,
				contentUrl: image,
				// The resources README publishes the asset licensing policy.
				// Credit distribution without claiming ownership of flag artwork.
				license:
					"https://github.com/Radian-os/radian-resources/blob/main/README.md",
				acquireLicensePage:
					"https://github.com/Radian-os/radian-resources/blob/main/packages/country-flags/README.md",
				creditText: "Distributed by Radian OS",
				copyrightNotice:
					"Copyright remains with the respective rights holders. Distributed under the MIT License.",
				url,
				encodingFormat: "image/svg+xml",
				representativeOfPage: true,
				isAccessibleForFree: true,
				creator: getPublisherSchema(),
				inLanguage: "en",
			},
			getBreadcrumbSchema([
				{ name: "Home", item: absoluteUrl("/") },
				{
					name: "Country Flags",
					item: absoluteUrl("/resources/flags"),
				},
				{ name: `${name} Flag` },
			]),
		],
	}
}

export function getBlogIndexStructuredData({
	posts,
}: {
	posts: Array<{ title: string; url: string }>
}): JsonLdObject {
	const url = absoluteUrl("/blog")

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Blog",
				"@id": `${url}#blog`,
				name: "Radian UI Blog",
				description:
					"Product updates, technical guides, and design system insights from the Radian team.",
				url,
				publisher: getPublisherSchema(),
				inLanguage: "en",
				blogPost: posts.map((post) => ({
					"@type": "BlogPosting",
					headline: post.title,
					url: post.url,
				})),
			},
			getBreadcrumbSchema([
				{ name: "Home", item: absoluteUrl("/") },
				{ name: "Blog" },
			]),
		],
	}
}

export function getBlogPostStructuredData({
	title,
	description,
	url,
	images,
	datePublished,
	dateModified,
	authors,
}: {
	title: string
	description: string
	url: string
	images: string[]
	datePublished: string
	dateModified: string
	authors: Array<{ name: string; url?: string }>
}): JsonLdObject {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "BlogPosting",
				"@id": `${url}#article`,
				headline: title,
				description,
				url,
				mainEntityOfPage: {
					"@type": "WebPage",
					"@id": url,
				},
				image: images,
				datePublished,
				dateModified,
				author: authors.map((author) =>
					author.name === websiteMetadata.name ||
					author.name === websiteMetadata.organizationName
						? getPublisherSchema()
						: {
								"@type": "Person",
								name: author.name,
								...(author.url ? { url: author.url } : {}),
							}
				),
				publisher: getPublisherSchema(),
				inLanguage: "en",
			},
			getBreadcrumbSchema([
				{ name: "Home", item: absoluteUrl("/") },
				{ name: "Blog", item: absoluteUrl("/blog") },
				{ name: title },
			]),
		],
	}
}
