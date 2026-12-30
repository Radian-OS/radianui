"use client"

import React, { useState } from "react"
import Link from "next/link"
import { HamburgerMenuIcon } from "@radix-ui/react-icons"
import { Plus } from "lucide-react"
import dynamic from "next/dynamic"
import { SearchDocs } from "@/components/navbar/search"
import { DesktopThemeToggler } from "@/components/theme-toggler"
import { cn } from "@/lib/utils"
import { Button, IconButton } from "@/registry/ui/button"
import { DesktopNavigation } from "./desktop-navigation"
import EarlyAccessButton from "./early-access-button"
import FigmaPreviewButton from "./figma-preview-button"
import { ThemePresetDropdown } from "./theme-preset-dropdown"
import { WebsiteLogo } from "./website-logo"

const MobileNavigation = dynamic(
	() =>
		import("@/components/navbar/mobile-tablet-navigation").then(
			(module) => module.MobileNavigation
		),
	{ ssr: false }
)

export interface NavigationBarProps {
	sticky?: boolean
	className?: string
}

export function NavigationBar({
	sticky = true,
	className,
}: NavigationBarProps = {}) {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
	const [hasOpenedMobileMenu, setHasOpenedMobileMenu] = useState(false)

	return (
		<>
			<nav
				className={cn(
					"border-soft bg-bg/90 z-50 box-content w-full border-b backdrop-blur-sm",
					sticky ? "sticky top-0" : "relative",
					className
				)}>
				<div className="mx-auto flex w-full max-w-368 items-center justify-between gap-4 px-4 py-3 md:px-5">
					<div className="flex items-center gap-6">
						<WebsiteLogo />
						<DesktopNavigation />
					</div>

					<div className="flex items-center gap-2">
						<SearchDocs />

						<FigmaPreviewButton iconOnly className="not-xl:hidden" />

						<EarlyAccessButton compact className="not-xl:hidden" />

						<ThemePresetDropdown />

						<Button
							variant="strong"
							color="primary"
							size="md"
							className="h-9 gap-1.5 rounded-full px-3.5 text-sm font-medium not-xl:hidden"
							asChild>
							<Link href="/themer" prefetch={false}>
								<Plus className="size-4" />
								New Project
							</Link>
						</Button>

						<DesktopThemeToggler />

						<IconButton
							aria-label="Open mobile navigation"
							color="neutral"
							variant="soft"
							className="xl:hidden"
							onClick={() => {
								setHasOpenedMobileMenu(true)
								setIsMobileMenuOpen(true)
							}}>
							<HamburgerMenuIcon className="size-6" />
						</IconButton>
					</div>
				</div>
			</nav>
			{hasOpenedMobileMenu ? (
				<MobileNavigation
					isMobileMenuOpen={isMobileMenuOpen}
					setIsMobileMenuOpen={setIsMobileMenuOpen}
				/>
			) : null}
		</>
	)
}
