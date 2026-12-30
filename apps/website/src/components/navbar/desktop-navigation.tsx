"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { BLOCKS_ITEMS, RESOURCE_ITEMS } from "@/config/navigation-config"
import { cn } from "@/lib/utils"
import { IconSlot } from "@/registry/icon/icon-library"
import { Badge } from "@/registry/ui/badge"
import { Button } from "@/registry/ui/button"
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from "@/registry/ui/navigation-menu"
import { ViewTools } from "./nav-icons"
import { ResourceIcon } from "./resource-icons"

export const designTools = [
	...RESOURCE_ITEMS.map((resource) => ({
		...resource,
		icon: resource.resourceIcon ? (
			<ResourceIcon name={resource.resourceIcon} />
		) : null,
	})),
	{
		title: "View all tools",
		description: "Browse every available tool.",
		url: "/docs/getting-started/resources",
		icon: <ViewTools />,
	},
]

export const additionalLinks = [
	{ title: "Introduction", href: "/docs/getting-started/introduction" },
	{ title: "Installation", href: "/docs/getting-started/installation" },
	{ title: "Blog", href: "/blog" },
	{ title: "Change Log", href: "/docs/getting-started/changelog" },
]

const BLOCKS_HOME_URL =
	process.env.NEXT_PUBLIC_BLOCKS_URL || "https://blocks.radianui.com"

export function DesktopNavigation() {
	const pathname = usePathname()

	const isComponents = pathname.startsWith("/docs/components")
	const isDocs = pathname.startsWith("/docs") && !isComponents
	const isBlog = pathname.startsWith("/blog")

	return (
		<section className="hidden items-center xl:flex">
			<NavigationMenu viewport={false}>
				<NavigationMenuList className="text-fg flex items-center gap-1 text-sm font-medium">
					<NavigationMenuItem>
						<Button
							variant="ghost"
							color="neutral"
							asChild
							className={cn(isComponents && "bg-fill1 text-fg")}>
							<Link href="/docs/components/accordion" prefetch={false}>
								Components
							</Link>
						</Button>
					</NavigationMenuItem>

					<NavigationMenuItem>
						<Button
							variant="ghost"
							color="neutral"
							asChild
							className={cn(isDocs && "bg-fill1 text-fg")}>
							<Link href="/docs/getting-started/introduction" prefetch={false}>
								Documentation
							</Link>
						</Button>
					</NavigationMenuItem>

					<NavigationMenuItem>
						<NavigationMenuTrigger className="bg-transparent">
							UI Blocks
						</NavigationMenuTrigger>
						<NavigationMenuContent className="p-0">
							<div className="flex w-[340px] flex-col gap-1 p-3">
								<span className="text-fg-tertiary px-2 py-1 text-xs font-medium uppercase">
									UI Blocks
								</span>
								<div className="grid grid-cols-2 gap-1">
									{BLOCKS_ITEMS.map((block) => (
										<NavigationMenuLink
											key={block.title}
											asChild
											className="rounded-md px-2 py-1.5 text-sm font-normal whitespace-nowrap">
											<Link
												href={block.url}
												prefetch={false}
												target="_blank"
												rel="noopener noreferrer">
												{block.title}
											</Link>
										</NavigationMenuLink>
									))}
								</div>
								<div className="border-soft mt-1 border-t pt-2">
									<NavigationMenuLink
										asChild
										className="flex flex-row items-center justify-between rounded-md px-2 py-1.5 text-sm font-medium">
										<Link
											href={BLOCKS_HOME_URL}
											prefetch={false}
											target="_blank"
											rel="noopener noreferrer">
											<span>Browse all blocks</span>
											<IconSlot
												slot="arrow-up-right"
												className="text-fg-tertiary size-4"
											/>
										</Link>
									</NavigationMenuLink>
								</div>
							</div>
						</NavigationMenuContent>
					</NavigationMenuItem>

					<NavigationMenuItem>
						<Button
							variant="ghost"
							color="neutral"
							asChild
							className={cn(isBlog && "bg-fill1 text-fg")}>
							<Link href="/blog" prefetch={false}>
								Blog
							</Link>
						</Button>
					</NavigationMenuItem>

					<NavigationMenuItem>
						<NavigationMenuTrigger className="bg-transparent">
							Resources
						</NavigationMenuTrigger>
						<NavigationMenuContent className="flex flex-row p-0">
							<div className="border-soft flex w-[700px] flex-col gap-1 border-r p-3">
								<span className="text-fg-tertiary p-2 text-xs font-medium uppercase">
									Design Tools
								</span>
								<div className="grid grid-cols-2 gap-2">
									{designTools.map((tool) => {
										const content = (
											<>
												<div
													className={`${tool.disabled ? "bg-fill2 text-fg-disabled [&_path]:fill-current [&_rect]:fill-current" : "bg-primary-accent"} flex size-10 shrink-0 items-center justify-center rounded-lg`}>
													{tool.icon}
												</div>
												<div className="flex flex-col">
													<div className="flex items-center gap-1.5">
														<span
															className={`${tool.isComingSoon ? "text-fg-tertiary" : "text-fg"} text-sm font-medium`}>
															{tool.title}
														</span>
														{tool.isComingSoon ? (
															<Badge
																variant="soft"
																color="neutral"
																size="sm"
																className="text-fg-disabled">
																Coming Soon
															</Badge>
														) : null}
													</div>
													<span
														className={`${tool.disabled ? "text-fg-disabled" : "text-fg-secondary"} text-sm font-normal`}>
														{tool.description}
													</span>
												</div>
											</>
										)

										return tool.disabled ? (
											<NavigationMenuLink
												key={tool.title}
												asChild
												className="flex min-h-16 cursor-not-allowed flex-row gap-3 rounded-lg p-3 hover:bg-transparent focus:bg-transparent">
												<div aria-disabled="true">{content}</div>
											</NavigationMenuLink>
										) : (
											<NavigationMenuLink
												key={tool.title}
												asChild
												className="flex min-h-16 flex-row gap-3 rounded-lg p-3">
												<Link href={tool.url} prefetch={false}>
													{content}
												</Link>
											</NavigationMenuLink>
										)
									})}
								</div>
							</div>
							<div className="bg-fill1-alpha flex flex-col gap-1.5 p-3">
								<span className="text-fg-tertiary p-2 text-xs font-medium uppercase">
									Additional Links
								</span>
								<div className="flex flex-col gap-1">
									{additionalLinks.map((link) => (
										<NavigationMenuLink
											key={link.title}
											asChild
											className="min-w-60 rounded-md px-2 py-1.5 text-sm font-normal">
											<Link href={link.href} prefetch={false}>
												{link.title}
											</Link>
										</NavigationMenuLink>
									))}
								</div>
							</div>
						</NavigationMenuContent>
					</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>
		</section>
	)
}
