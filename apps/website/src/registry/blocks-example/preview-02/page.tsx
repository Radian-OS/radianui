"use client"

import React, { useRef, useState } from "react"
import { motion, useAnimationFrame, useMotionValue } from "motion/react"
import {
	Area,
	AreaChart,
	Bar,
	BarChart,
	CartesianGrid,
	Cell,
	Line,
	LineChart,
	ReferenceDot,
	ReferenceLine,
	XAxis,
} from "recharts"
import { cn } from "@/lib/utils"
import { IconSlot } from "@/registry/icon/icon-library"
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Banner, BannerDescription, BannerIcon } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@/components/ui/tooltip"
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/registry/ui/chart"
import { Divider } from "@/registry/ui/divider"
import { Table, TableBody, TableCell, TableRow } from "@/registry/ui/table"

// ---------------------------------------------------------------------------
// Inline Color-Changeable Radian Logo & Shared Helpers
// ---------------------------------------------------------------------------

function RadianLogo({ inverse = false }: { inverse?: boolean }) {
	return (
		<span
			className={cn(
				"inline-flex items-center gap-2",
				inverse ? "text-white" : "text-fg"
			)}>
			<svg
				width="24"
				height="24"
				viewBox="0 0 24 24"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				aria-hidden="true">
				<path
					d="M17.6 0H6.4C2.86538 0 0 2.86538 0 6.4V17.6C0 21.1346 2.86538 24 6.4 24H17.6C21.1346 24 24 21.1346 24 17.6V6.4C24 2.86538 21.1346 0 17.6 0Z"
					fill="var(--color-primary)"
				/>
				<path
					d="M17.3114 12.9528C17.5314 13.412 17.3378 13.984 17.1954 14.448C16.925 15.2256 16.4618 15.9096 15.8546 16.46C15.5538 16.744 15.2322 16.9928 14.8634 17.1896C13.3586 18.0296 11.3562 18.0088 9.87139 17.1368C9.25859 16.7728 8.42579 16.2424 8.89859 15.4288C9.07459 15.1664 9.32739 14.8696 9.64579 14.908C9.86739 14.9384 10.0562 15.172 10.2338 15.3184C10.6938 15.7136 11.209 15.948 11.8466 16.068C12.809 16.2392 13.8402 15.9544 14.5882 15.332C15.1786 14.8344 15.5754 14.16 15.709 13.3896C15.757 13.1248 15.7858 12.7488 16.009 12.6024C16.3778 12.3712 17.0994 12.556 17.3082 12.9464L17.3106 12.9512L17.3114 12.9528Z"
					fill="var(--color-primary-fg)"
				/>
				<path
					d="M20.7583 8.47038C20.9015 8.50238 20.8647 8.82718 20.7871 8.95118C20.6511 9.16638 20.1887 9.47038 19.2023 9.96398C14.8887 11.9664 10.9447 13.3536 5.5215 14.8016C4.8207 14.9888 4.2999 15.036 3.9119 15.036C3.5239 15.036 2.8431 14.904 3.3455 14.5664C3.8479 14.2288 4.0751 14.096 4.2351 14.0024C6.1831 12.9184 6.0903 12.1416 6.7647 10.1552C7.7447 6.92958 11.5895 5.44398 14.5935 6.83278C15.6847 7.31998 16.3751 8.18318 17.5471 8.47678C18.2087 8.64398 19.1575 8.62958 19.8519 8.55678C20.1279 8.55998 20.4839 8.40878 20.7575 8.47038H20.7583ZM10.1863 11.8464C11.3863 11.4168 12.8015 10.9424 13.8039 10.5568C14.1135 10.4368 14.4023 10.3472 14.7223 10.1968C14.8631 10.1296 14.9959 10.0272 15.1399 9.88158C15.5879 9.39998 14.3351 8.69838 13.9751 8.50558C11.5511 7.23518 8.6903 8.84398 8.3559 11.5168C8.2967 12.08 8.5103 12.316 9.0639 12.1928C9.4479 12.1104 9.8415 11.9656 10.1791 11.848L10.1855 11.8456L10.1863 11.8464Z"
					fill="var(--color-primary-fg)"
				/>
			</svg>
			<span className="font-heading text-lg font-semibold tracking-tight">
				Radian
			</span>
		</span>
	)
}

function Eyebrow({
	label,
	inverse = false,
	centered = false,
}: {
	label: string
	inverse?: boolean
	centered?: boolean
}) {
	return (
		<div
			className={cn(
				"inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase",
				centered && "justify-center",
				inverse ? "text-white" : "text-fg-secondary"
			)}>
			<span
				aria-hidden="true"
				className="bg-primary inline-flex h-2 w-3.5 -skew-x-12 rounded-xs"
			/>
			<span>{label}</span>
		</div>
	)
}

function BrandMarqueeTrack({
	items,
	speed = 28,
	reverse = false,
	inverse = false,
}: {
	items: string[]
	speed?: number
	reverse?: boolean
	inverse?: boolean
}) {
	const x = useMotionValue(0)
	const isHovered = useRef(false)
	const trackRef = useRef<HTMLDivElement>(null)

	useAnimationFrame((_, delta) => {
		if (isHovered.current || !trackRef.current) return
		const halfWidth = trackRef.current.scrollWidth / 2
		if (halfWidth <= 0) return

		const step = (speed * delta) / 1000
		let next = x.get() + (reverse ? step : -step)
		if (reverse) {
			if (next >= 0) next -= halfWidth
		} else if (Math.abs(next) >= halfWidth) {
			next += halfWidth
		}
		x.set(next)
	})

	return (
		<div
			className="w-full max-w-full min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] py-1 [contain:inline-size]"
			onMouseEnter={() => {
				isHovered.current = true
			}}
			onMouseLeave={() => {
				isHovered.current = false
			}}>
			<motion.div
				ref={trackRef}
				style={{ x }}
				className="flex w-max will-change-transform">
				{[0, 1].map((dup) => (
					<div key={dup} className="flex shrink-0 items-center gap-3 pr-3">
						{items.map((label, idx) => (
							<Badge
								key={`${dup}-${idx}`}
								variant="outline"
								color="neutral"
								className={cn(
									"px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shadow-none",
									inverse
										? "border-alpha bg-[#111318] text-white"
										: "border-soft bg-fill1 text-fg-secondary"
								)}>
								{label}
							</Badge>
						))}
					</div>
				))}
			</motion.div>
		</div>
	)
}

// ---------------------------------------------------------------------------
// 1. Announcement Bar
// ---------------------------------------------------------------------------

export function AgentlabAnnouncementBar() {
	return (
		<Banner
			id="announcement-bar"
			aria-label="Announcement"
			variant="strong"
			className="rounded-none py-2">
			<BannerIcon>
				<IconSlot slot="sparkles" className="size-3.5 shrink-0" />
			</BannerIcon>
			<BannerDescription className="px-4 text-center text-xs font-medium whitespace-normal">
				Radian Raises $5M+ Seed to Automate Finance Operations
			</BannerDescription>
		</Banner>
	)
}

// ---------------------------------------------------------------------------
// 2. Navbar
// ---------------------------------------------------------------------------

const navLinks = [
	{ label: "Platform", href: "#product" },
	{ label: "Customers", href: "#testimonials-section" },
	{ label: "Pricing", href: "#roi-section" },
	{ label: "Company", href: "#company", hasDropdown: true },
]

const companyLinks = [
	{
		label: "About",
		href: "#problem-section",
		description: "Company overview",
	},
	{
		label: "Blog",
		href: "#testimonials-section",
		description: "Latest insights",
	},
	{
		label: "Careers",
		href: "#industry-section",
		description: "Join our team",
	},
	{
		label: "Contact",
		href: "#cta-banner",
		description: "Get in touch",
	},
]

const usefulLinks = [
	{
		label: "Changelog",
		href: "#product",
		description: "Latest updates",
	},
	{
		label: "Waitlist",
		href: "#cta-banner",
		description: "Join early",
	},
	{
		label: "Terms & Conditions",
		href: "#security-section",
		description: "Legal terms of use",
	},
	{
		label: "Privacy Policy",
		href: "#security-section",
		description: "How we handle data",
	},
]

export function AgentlabNavbar() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
	const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false)

	return (
		<header
			id="navbar"
			className="border-soft bg-bg sticky top-0 z-50 w-full border-b">
			<div className="mx-4 flex h-16 max-w-7xl items-center justify-between gap-4 min-[1312px]:mx-auto lg:px-4">
				<div className="flex items-center gap-8">
					<a
						href="#hero-section"
						className="flex items-center transition-opacity hover:opacity-85">
						<RadianLogo />
					</a>

					<NavigationMenu viewport={false} className="hidden lg:flex">
						<NavigationMenuList className="gap-1">
							{navLinks.map((item) =>
								item.hasDropdown ? (
									<NavigationMenuItem key={item.label}>
										<NavigationMenuTrigger className="hover:bg-fill1-alpha text-fg hover:text-fg bg-transparent text-sm font-medium">
											{item.label}
										</NavigationMenuTrigger>
										<NavigationMenuContent
											align="center"
											className="border-soft bg-elevation-level1 mt-2 w-[640px] max-w-[calc(100vw-2rem)] rounded-2xl border p-5 shadow-xl">
											<div className="grid grid-cols-[1fr_1fr_220px] gap-6">
												<div>
													<p className="text-fg-tertiary mb-3 px-2.5 text-[11px] font-semibold tracking-wider uppercase">
														Company
													</p>
													<ul className="flex flex-col gap-0.5">
														{companyLinks.map((sub) => (
															<li key={sub.label}>
																<NavigationMenuLink
																	asChild
																	className="hover:bg-fill1 block rounded-lg px-2.5 py-2 transition-colors">
																	<a href={sub.href}>
																		<span className="text-fg block text-sm font-medium whitespace-nowrap">
																			{sub.label}
																		</span>
																		<span className="text-fg-secondary mt-0.5 block text-xs whitespace-nowrap">
																			{sub.description}
																		</span>
																	</a>
																</NavigationMenuLink>
															</li>
														))}
													</ul>
												</div>

												<div>
													<p className="text-fg-tertiary mb-3 px-2.5 text-[11px] font-semibold tracking-wider uppercase">
														Useful
													</p>
													<ul className="flex flex-col gap-0.5">
														{usefulLinks.map((sub) => (
															<li key={sub.label}>
																<NavigationMenuLink
																	asChild
																	className="hover:bg-fill1 block rounded-lg px-2.5 py-2 transition-colors">
																	<a href={sub.href}>
																		<span className="text-fg block text-sm font-medium whitespace-nowrap">
																			{sub.label}
																		</span>
																		<span className="text-fg-secondary mt-0.5 block text-xs whitespace-nowrap">
																			{sub.description}
																		</span>
																	</a>
																</NavigationMenuLink>
															</li>
														))}
													</ul>
												</div>

												<a
													href="#product"
													className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#090A0D] p-5 text-white transition-opacity hover:opacity-95">
													<span
														aria-hidden="true"
														className="bg-primary/25 pointer-events-none absolute -top-8 -right-8 size-32 rounded-full blur-2xl"
													/>
													<div className="relative z-10">
														<span className="border-primary/30 bg-primary/15 text-primary inline-block w-fit rounded-full border px-2 py-0.5 text-[10px] font-medium tracking-wider uppercase">
															What&apos;s New
														</span>
														<p className="mt-3 text-sm font-semibold text-white">
															Radian 3.0 Treasury
														</p>
														<p className="text-fg-tertiary mt-1.5 text-xs leading-relaxed">
															Automate multi-entity close and live FX
															consolidation.
														</p>
													</div>
													<span className="text-primary relative z-10 mt-4 inline-flex items-center gap-1 text-xs font-medium">
														<span>Read announcement</span>
														<IconSlot slot="arrow-right" className="size-3.5" />
													</span>
												</a>
											</div>
										</NavigationMenuContent>
									</NavigationMenuItem>
								) : (
									<NavigationMenuItem key={item.label}>
										<NavigationMenuLink
											asChild
											className={cn(
												navigationMenuTriggerStyle(),
												"hover:bg-fill1-alpha text-fg hover:text-fg bg-transparent text-sm font-medium"
											)}>
											<a href={item.href}>{item.label}</a>
										</NavigationMenuLink>
									</NavigationMenuItem>
								)
							)}
						</NavigationMenuList>
					</NavigationMenu>
				</div>

				<div className="hidden items-center lg:flex">
					<Button>Get Started</Button>
				</div>

				<Button
					variant="outline"
					color="neutral"
					onClick={() => setMobileMenuOpen((v) => !v)}
					aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
					className="lg:hidden">
					<IconSlot slot={mobileMenuOpen ? "cross" : "menu"} />
				</Button>
			</div>

			{mobileMenuOpen && (
				<div className="border-soft bg-bg border-t px-4 pt-3 pb-5 lg:hidden">
					<nav className="flex flex-col gap-1">
						{navLinks.map((item) =>
							item.hasDropdown ? (
								<div key={item.label} className="flex flex-col">
									<button
										type="button"
										onClick={() => setMobileCompanyOpen((v) => !v)}
										className="text-fg flex items-center justify-between py-2.5 text-sm font-medium transition-opacity hover:opacity-80">
										<span>{item.label}</span>
										<IconSlot
											slot="down"
											className={cn(
												"size-4 transition-transform",
												mobileCompanyOpen && "rotate-180"
											)}
										/>
									</button>
									{mobileCompanyOpen && (
										<div className="border-soft ml-2 flex flex-col gap-1 border-l pb-2 pl-3">
											{companyLinks.map((sub) => (
												<a
													key={sub.label}
													href={sub.href}
													onClick={() => setMobileMenuOpen(false)}
													className="text-fg-secondary hover:text-fg py-1.5 text-sm transition-colors">
													{sub.label}
												</a>
											))}
										</div>
									)}
								</div>
							) : (
								<a
									key={item.label}
									href={item.href}
									onClick={() => setMobileMenuOpen(false)}
									className="text-fg flex items-center justify-between py-2.5 text-sm font-medium transition-opacity hover:opacity-80">
									<span>{item.label}</span>
								</a>
							)
						)}
						<Button className="mt-3 w-full">Get Started</Button>
					</nav>
				</div>
			)}
		</header>
	)
}

// ---------------------------------------------------------------------------
// 3. Hero Section
// ---------------------------------------------------------------------------

const heroCashFlowData = [
	{ period: "Q1", value: 40 },
	{ period: "Feb", value: 55 },
	{ period: "Mar", value: 48 },
	{ period: "Q2", value: 65 },
	{ period: "May", value: 60 },
	{ period: "Jun", value: 75 },
	{ period: "Q3", value: 70 },
	{ period: "Aug", value: 82 },
	{ period: "Sep", value: 78 },
	{ period: "Oct", value: 88 },
	{ period: "Nov", value: 85 },
	{ period: "Q4", value: 100 },
]

const heroCashFlowChartConfig = {
	value: {
		label: "Liquidity ($M)",
		color: "var(--color-primary)",
	},
} satisfies ChartConfig

const treasuryAccounts = [
	{
		name: "Mercury Operating",
		balance: "$4,120,450.00",
		slot: "building" as const,
	},
	{
		name: "J.P. Morgan Treasury",
		balance: "$6,850,000.00",
		slot: "shield" as const,
	},
	{
		name: "Stripe Clearing",
		balance: "$1,509,800.00",
		slot: "card" as const,
	},
]

export function AgentlabHeroSection() {
	return (
		<section id="hero-section" className="bg-bg relative overflow-hidden">
			<div className="border-soft mx-4 max-w-7xl border-x border-dashed px-5 pt-12 pb-12 min-[1312px]:mx-auto sm:px-6 md:pt-20 md:pb-16 lg:px-10">
				<div className="mx-auto flex max-w-3xl flex-col items-center text-center">
					<motion.div
						whileHover={{ scale: 1.05 }}
						transition={{ duration: 0.2, ease: [0.44, 0, 0.56, 1] }}
						className="border-soft bg-elevation-level1 rounded-control-lg mb-6 inline-flex max-w-full min-w-0 cursor-pointer items-center gap-2 overflow-hidden border py-1 pr-3 pl-1 text-xs">
						<Badge
							variant="strong"
							color="primary"
							size="sm"
							className="shrink-0">
							New
						</Badge>
						<span className="text-fg min-w-0 truncate">
							Radian 3.0 brings your treasury and close workflows together
						</span>
						<IconSlot
							slot="right"
							className="text-fg-tertiary size-3.5 shrink-0"
						/>
					</motion.div>

					<motion.h1
						initial={{ opacity: 0.001, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
						className="font-heading text-fg max-w-3xl text-center text-3xl leading-[1.12] font-medium tracking-tight sm:text-4xl lg:text-5xl">
						Automate Your Finance Stack From Close to Cash Flow
					</motion.h1>

					<p className="text-fg-secondary mt-5 max-w-xl text-base leading-relaxed">
						Unify treasury, reconciliation, and spend controls to close books
						faster and track cash flow in real time.
					</p>

					<div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
						<Button
							variant="outline"
							color="neutral"
							className="w-full sm:w-auto">
							Talk to Sales
						</Button>
						<Button className="w-full sm:w-auto">
							<IconSlot slot="arrow-right" />
							<span>Start for Free</span>
						</Button>
					</div>
				</div>

				{/* Asymmetric 2-Column Hero Visuals (833x571.75 & 411x571.75) */}
				<div className="mt-12 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-[minmax(0,833fr)_minmax(0,411fr)] lg:gap-4">
					{/* Left: Minimalist Dark Gradient + Floating Multi-Entity Treasury Card */}
					<div className="relative flex min-h-80 items-center justify-center overflow-hidden bg-[#090A0D] p-4 sm:min-h-96 sm:p-10 lg:h-[571.75px]">
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-0"
							style={{
								background:
									"radial-gradient(circle at 80% 18%, color-mix(in oklch, var(--color-primary) 28%, transparent) 0%, transparent 55%)",
							}}
						/>

						<Card className="border-soft relative z-10 mx-auto w-full max-w-md shadow-2xl">
							<CardHeader className="flex flex-row items-center justify-between gap-2 pb-0">
								<span className="text-fg-tertiary text-xs font-semibold tracking-wider uppercase">
									Multi-Entity Treasury
								</span>
								<Badge variant="soft" color="success" size="sm">
									+4.2% this month
								</Badge>
							</CardHeader>
							<CardContent>
								<div>
									<p className="text-fg-secondary text-xs font-medium">
										Total Liquidity
									</p>
									<p className="font-heading text-fg mt-1 text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
										$12,480,250.00
									</p>
								</div>

								<div className="my-5">
									<ChartContainer
										config={heroCashFlowChartConfig}
										className="aspect-auto h-32 w-full">
										<BarChart
											data={heroCashFlowData}
											margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
											<XAxis
												dataKey="period"
												tickLine={false}
												axisLine={{ stroke: "var(--color-soft)" }}
												tickMargin={6}
												ticks={["Q1", "Q2", "Q3", "Q4"]}
												tick={{
													fill: "var(--color-fg-tertiary)",
													fontSize: 10,
												}}
											/>
											<ChartTooltip
												cursor={{ fill: "var(--color-primary-accent)" }}
												content={<ChartTooltipContent hideLabel />}
											/>
											<Bar dataKey="value" radius={[3, 3, 0, 0]}>
												{heroCashFlowData.map((_, idx) => (
													<Cell
														key={idx}
														fill={
															idx === heroCashFlowData.length - 1
																? "var(--color-primary)"
																: "var(--color-fill3)"
														}
													/>
												))}
											</Bar>
										</BarChart>
									</ChartContainer>
								</div>

								<div className="divide-soft border-soft mt-4 divide-y border-t pt-2">
									{treasuryAccounts.map((account) => (
										<div
											key={account.name}
											className="flex items-center justify-between gap-3 py-2.5">
											<div className="flex items-center gap-2.5">
												<span className="bg-fill1 border-soft text-fg-secondary flex size-7 shrink-0 items-center justify-center rounded-md border">
													<IconSlot slot={account.slot} className="size-3.5" />
												</span>
												<span className="text-fg text-xs font-medium">
													{account.name}
												</span>
											</div>
											<span className="text-fg text-xs font-medium tabular-nums">
												{account.balance}
											</span>
										</div>
									))}
								</div>
							</CardContent>
						</Card>
					</div>

					{/* Right: Clean Editorial Finance Photograph */}
					<Card className="bg-fill2 border-soft relative aspect-[4/3] overflow-hidden rounded-none border-0 p-0 sm:aspect-[16/10] lg:aspect-auto lg:h-[571.75px]">
						<img
							src="/preview-02-finance-leader.jpg"
							alt="Finance leader reviewing financial reports on a laptop"
							className="h-full w-full object-cover object-top"
						/>
					</Card>
				</div>
			</div>
		</section>
	)
}

// ---------------------------------------------------------------------------
// 4. Logo Strip (from Ondrel Product Planning)
// ---------------------------------------------------------------------------

const partnerBrands = [
	{
		name: "Linear",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/productivity-work/wordmark/linear.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/productivity-work/wordmark/linear.svg",
	},
	{
		name: "GitHub",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/development/wordmark/github.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/development/wordmark/github.svg",
	},
	{
		name: "PayPal",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/finance-payments/wordmark/paypal.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/finance-payments/wordmark/paypal.svg",
	},
	{
		name: "Airtable",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/productivity-work/wordmark/airtable.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/productivity-work/wordmark/airtable.svg",
	},
	{
		name: "ClickUp",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/productivity-work/wordmark/clickup.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/productivity-work/wordmark/clickup.svg",
	},
	{
		name: "Next.js",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/frameworks/wordmark/nextjs.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/frameworks/wordmark/nextjs.svg",
	},
	{
		name: "VS Code",
		light:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/light/neutral/technology/wordmark/vs-code.svg",
		dark: "https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@main/packages/brand-logos/src/dark/neutral/technology/wordmark/vs-code.svg",
	},
]

export function AgentlabLogoMarquee() {
	const x = useMotionValue(0)
	const isHovered = useRef(false)
	const trackRef = useRef<HTMLDivElement>(null)

	useAnimationFrame((_, delta) => {
		if (isHovered.current || !trackRef.current) return
		const halfWidth = trackRef.current.scrollWidth / 2
		if (halfWidth <= 0) return

		const current = x.get()
		let next = current - (32 * delta) / 1000
		if (Math.abs(next) >= halfWidth) {
			next += halfWidth
		}
		x.set(next)
	})

	return (
		<section id="logo-marquee" className="border-soft bg-bg border-y">
			<div className="border-soft mx-4 flex max-w-7xl flex-col items-center gap-6 overflow-hidden border-x border-dashed px-5 py-10 min-[1312px]:mx-auto sm:px-6 lg:px-10">
				<p className="text-fg-secondary text-center text-xs">
					Trusted by 500+ finance teams, from fast-growing startups to global
					enterprises
				</p>
				<div
					className="w-full max-w-full min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] py-1 [contain:inline-size] sm:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
					onMouseEnter={() => {
						isHovered.current = true
					}}
					onMouseLeave={() => {
						isHovered.current = false
					}}>
					<motion.div
						ref={trackRef}
						style={{ x }}
						className="flex w-max will-change-transform">
						{[0, 1].map((trackIdx) => (
							<div
								key={trackIdx}
								className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6">
								{partnerBrands.map((brand) => (
									<div
										key={`${trackIdx}-${brand.name}`}
										className="h-8 shrink-0 opacity-80 sm:h-12">
										<img
											src={brand.light}
											alt={brand.name}
											className="h-8 w-auto sm:h-12 dark:hidden"
										/>
										<img
											src={brand.dark}
											alt={brand.name}
											className="hidden h-8 w-auto sm:h-12 dark:block"
										/>
									</div>
								))}
							</div>
						))}
					</motion.div>
				</div>
			</div>
		</section>
	)
}

// ---------------------------------------------------------------------------
// 5. Problem Section — DARK
// ---------------------------------------------------------------------------

const delayedCashData = [
	{ day: "D1", cash: 62 },
	{ day: "D4", cash: 64 },
	{ day: "D8", cash: 61 },
	{ day: "D12", cash: 65 },
	{ day: "D16", cash: null },
	{ day: "D20", cash: null },
	{ day: "D24", cash: null },
	{ day: "D28", cash: null },
]

const delayedCashChartConfig = {
	cash: {
		label: "Cash Position",
		color: "var(--color-fg-tertiary)",
	},
} satisfies ChartConfig

const problemCards = [
	{
		id: "feeds",
		title: "Disconnected Bank Feeds",
	},
	{
		id: "reconciliation",
		title: "Manual Reconciliation",
	},
	{
		id: "visibility",
		title: "Delayed Cash Visibility",
	},
] as const

function ProblemMicroUi({ id }: { id: (typeof problemCards)[number]["id"] }) {
	if (id === "feeds") {
		const feeds = [
			{ bank: "Chase", status: "Sync Failed", tone: "red" as const },
			{ bank: "SVB", status: "Manual CSV", tone: "amber" as const },
			{ bank: "Stripe", status: "Sync Failed", tone: "red" as const },
		]
		return (
			<div className="border-alpha flex h-40 flex-col justify-between rounded-xl border bg-[#0F1115] p-4">
				<div className="divide-soft-alpha divide-y">
					{feeds.map((row) => (
						<div
							key={row.bank}
							className="flex items-center justify-between gap-2 py-2.5 text-xs first:pt-0 last:pb-0">
							<span className="font-medium text-[#E5E7EB]">{row.bank}</span>
							<Badge
								size="sm"
								className={cn(
									"border font-medium shadow-none",
									row.tone === "red"
										? "border-error/30 bg-error/15 text-error"
										: "border-warning/30 bg-warning/15 text-warning"
								)}>
								{row.status}
							</Badge>
						</div>
					))}
				</div>
			</div>
		)
	}

	if (id === "reconciliation") {
		const rows = [
			{ ref: "TX-4012", ledger: "$18,450.00", mismatch: false },
			{ ref: "TX-4013", ledger: "Unmatched: -$4,210.00", mismatch: true },
			{ ref: "TX-4014", ledger: "$9,120.00", mismatch: false },
		]
		return (
			<div className="border-alpha flex h-40 flex-col justify-center overflow-hidden rounded-xl border bg-[#0F1115] p-4">
				<Table className="text-xs tabular-nums">
					<TableBody>
						{rows.map((row) => (
							<TableRow
								key={row.ref}
								className="border-soft-alpha border-b last:border-b-0 hover:bg-transparent">
								<TableCell className="border-soft-alpha border-r px-2.5 py-2 font-mono text-[#6B7280]">
									{row.ref}
								</TableCell>
								<TableCell className="px-2.5 py-2">
									{row.mismatch ? (
										<Badge
											size="sm"
											className="border-error/30 bg-error/15 text-error border font-medium shadow-none">
											{row.ledger}
										</Badge>
									) : (
										<span className="font-medium text-[#E5E7EB]">
											{row.ledger}
										</span>
									)}
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>
		)
	}

	return (
		<div className="border-alpha flex h-40 flex-col justify-between rounded-xl border bg-[#0F1115] p-4">
			<div className="flex flex-wrap items-center justify-between gap-1.5">
				<span className="text-xs font-medium text-[#E5E7EB]">
					Cash Position
				</span>
				<Badge
					size="sm"
					className="border-alpha text-fg-tertiary border bg-white/5 font-normal shadow-none">
					Last updated 14 days ago
				</Badge>
			</div>
			<ChartContainer
				config={delayedCashChartConfig}
				className="aspect-auto h-20 w-full">
				<LineChart
					data={delayedCashData}
					margin={{ top: 10, right: 8, left: 8, bottom: 4 }}>
					<CartesianGrid
						vertical={false}
						stroke="rgba(255,255,255,0.06)"
						strokeDasharray="3 3"
					/>
					<ReferenceLine
						y={55}
						stroke="rgba(255,255,255,0.12)"
						strokeDasharray="3 3"
					/>
					<ReferenceLine
						x="D12"
						stroke="rgba(255,255,255,0.18)"
						strokeDasharray="3 3"
					/>
					<Line
						type="monotone"
						dataKey="cash"
						stroke="rgba(229,231,235,0.55)"
						strokeWidth={1.75}
						dot={false}
						connectNulls={false}
					/>
					<ReferenceDot
						x="D12"
						y={65}
						r={4}
						fill="#9CA3AF"
						stroke="rgba(156,163,175,0.35)"
						strokeWidth={6}
					/>
				</LineChart>
			</ChartContainer>
		</div>
	)
}

export function AgentlabProblemSection() {
	return (
		<section
			id="problem-section"
			className="relative overflow-hidden bg-[#090A0D] text-white">
			<div className="border-soft-alpha mx-4 max-w-7xl border-x border-dashed px-5 py-14 min-[1312px]:mx-auto sm:px-6 sm:py-20 lg:px-10 lg:py-28">
				<div className="mx-auto max-w-3xl text-center">
					<Eyebrow label="The Problem" inverse centered />
					<h2 className="font-heading mt-5 text-2xl leading-[1.15] font-medium tracking-tight text-white sm:text-3xl lg:text-[2.5rem]">
						Most Finance Teams Operate with Fragmented Ledgers, Manual
						Spreadsheets, and Delayed Cash Visibility.
					</h2>
				</div>

				<div className="divide-alpha border-alpha mt-14 grid grid-cols-1 divide-y border md:grid-cols-3 md:divide-x md:divide-y-0">
					{problemCards.map((item) => (
						<div
							key={item.title}
							className="flex min-h-72 flex-col justify-between p-6 sm:p-8 lg:p-10">
							<ProblemMicroUi id={item.id} />

							<h3 className="font-heading mt-10 text-xl leading-snug font-medium tracking-tight text-white">
								{item.title}
							</h3>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

// ---------------------------------------------------------------------------
// 6. Solution Section — LIGHT
// ---------------------------------------------------------------------------

const approvalSteps = [
	{
		role: "Ops Lead",
		status: "Approved ✓",
		approved: true,
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/3.png",
		initials: "OL",
	},
	{
		role: "VP Finance",
		status: "Approved ✓",
		approved: true,
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/4.png",
		initials: "VF",
	},
	{
		role: "CFO",
		status: "Pending",
		approved: false,
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/7.png",
		initials: "CF",
	},
]

const forecastDataBase = [
	{ month: "Jul", projected: 3.6, burn: 0.24 },
	{ month: "Aug", projected: 3.9, burn: 0.25 },
	{ month: "Sep", projected: 4.35, burn: 0.26 },
	{ month: "Oct", projected: 4.82, burn: 0.26 },
	{ month: "Nov", projected: 5.15, burn: 0.27 },
	{ month: "Dec", projected: 5.55, burn: 0.28 },
]

const forecastDataConservative = [
	{ month: "Jul", projected: 3.6, burn: 0.27 },
	{ month: "Aug", projected: 3.75, burn: 0.28 },
	{ month: "Sep", projected: 3.96, burn: 0.29 },
	{ month: "Oct", projected: 4.15, burn: 0.29 },
	{ month: "Nov", projected: 4.38, burn: 0.3 },
	{ month: "Dec", projected: 4.62, burn: 0.31 },
]

const forecastChartConfig = {
	projected: {
		label: "Projected Cash ($M)",
		color: "var(--color-fg)",
	},
	burn: {
		label: "Monthly Burn ($M)",
		color: "var(--color-primary)",
	},
} satisfies ChartConfig

export function AgentlabSolutionSection() {
	const [forecastScenario, setForecastScenario] = useState<
		"base" | "conservative"
	>("base")
	const [flagReason, setFlagReason] = useState<string | null>(null)

	return (
		<section id="product" className="bg-bg relative overflow-hidden">
			<div className="border-soft mx-4 max-w-7xl border-x border-dashed px-5 py-14 min-[1312px]:mx-auto sm:px-6 sm:py-20 lg:px-10 lg:py-28">
				<div className="mx-auto max-w-4xl text-center">
					<Eyebrow label="The Solution" centered />
					<h2 className="font-heading text-fg mt-5 text-2xl leading-[1.15] font-medium tracking-tight sm:text-3xl lg:text-[2.5rem]">
						Streamline Month-End Close, Eliminate Manual Errors, and Forecast
						Cash Flow 10x Faster with Modern Finance Infrastructure
					</h2>
				</div>

				<div className="mt-20 space-y-24 md:mt-24 md:space-y-32">
					{/* Row 1: Reconciliation Rules */}
					<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
						<div className="lg:col-span-5">
							<Eyebrow label="Reconciliation Rules" />
							<h3 className="heading-3 text-fg mt-4">
								Reconcile Accounts in Minutes
							</h3>
							<p className="text-fg-secondary mt-4 text-base leading-relaxed">
								Build custom matching rules with a visual builder — no
								spreadsheets required. Define triggers, categories, and ledger
								logic in clicks.
							</p>
							<ul className="mt-6 space-y-3">
								{[
									"Automated transaction matching",
									"Pre-built accounting rule templates",
									"Instant sync to your ERP",
								].map((bullet) => (
									<li
										key={bullet}
										className="text-fg flex items-center gap-2.5 text-sm font-medium">
										<IconSlot
											slot="arrow-right"
											className="text-fg-secondary size-4 shrink-0"
										/>
										<span>{bullet}</span>
									</li>
								))}
							</ul>
						</div>

						<div className="bg-primary relative flex min-h-80 items-center justify-center overflow-hidden rounded-lg p-4 sm:min-h-96 sm:p-10 lg:col-span-7">
							<Card className="border-soft w-full max-w-lg shadow-2xl">
								<CardHeader className="border-soft flex flex-row items-center justify-between border-b pb-3.5">
									<span className="text-fg text-xs font-semibold tracking-wider uppercase">
										Bank-to-Ledger Matching
									</span>
									<Badge variant="soft" color="success" size="sm">
										3 / 3 Matched
									</Badge>
								</CardHeader>
								<CardContent className="pt-4">
									<div className="hidden grid-cols-[1fr_2rem_1fr] items-center gap-2 text-xs font-semibold tracking-wider uppercase sm:grid">
										<span className="text-fg-tertiary">Bank Feed</span>
										<span />
										<span className="text-fg-tertiary">NetSuite Ledger</span>
									</div>

									<div className="mt-2.5 space-y-2.5">
										{[
											{
												bank: "AWS Cloud",
												amount: "-$1,420",
												positive: false,
												gl: "6400 · Cloud Infra",
											},
											{
												bank: "Stripe Payout",
												amount: "+$18,500",
												positive: true,
												gl: "4010 · SaaS Revenue",
											},
											{
												bank: "Figma Inc.",
												amount: "-$640",
												positive: false,
												gl: "6210 · Software",
											},
										].map((row) => (
											<div
												key={row.bank}
												className="grid grid-cols-1 items-center gap-1.5 sm:grid-cols-[1fr_2rem_1fr] sm:gap-2">
												<div className="border-soft bg-fill1 flex min-w-0 items-center justify-between gap-2 rounded-md border px-3 py-2 text-xs">
													<span className="text-fg truncate font-medium">
														{row.bank}
													</span>
													<span
														className={cn(
															"shrink-0 font-semibold tabular-nums",
															row.positive ? "text-success" : "text-fg"
														)}>
														{row.amount}
													</span>
												</div>

												<div
													aria-hidden="true"
													className="hidden items-center sm:flex">
													<span className="bg-soft size-1.5 shrink-0 rounded-full" />
													<span className="border-soft w-full border-t border-dashed" />
													<span className="bg-success size-1.5 shrink-0 rounded-full" />
												</div>

												<div className="border-soft bg-bg flex min-w-0 items-center justify-between gap-2 rounded-md border px-3 py-2 text-xs">
													<span className="text-fg truncate font-medium">
														{row.gl}
													</span>
													<Badge variant="soft" color="success" size="sm">
														Matched
													</Badge>
												</div>
											</div>
										))}
									</div>
								</CardContent>
							</Card>
						</div>
					</div>

					{/* Row 2: Approval Workflows */}
					<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
						<div className="bg-primary order-2 flex min-h-80 items-center justify-center overflow-hidden rounded-lg p-4 sm:min-h-96 sm:p-10 lg:order-1 lg:col-span-7">
							<Card className="border-soft w-full max-w-md shadow-2xl">
								<CardHeader className="border-soft flex flex-row items-center justify-between border-b pb-3.5">
									<span className="text-fg text-xs font-semibold">
										Invoice #INV-2048
									</span>
									<Badge variant="soft" color="warning" size="sm">
										{flagReason ? `Flagged: ${flagReason}` : "Pending CFO"}
									</Badge>
								</CardHeader>
								<CardContent className="pt-4">
									<div className="border-soft bg-fill1 grid grid-cols-1 gap-3 rounded-md border p-3.5 sm:grid-cols-3">
										<div>
											<p className="text-fg-tertiary text-xs font-semibold uppercase">
												Vendor
											</p>
											<p className="text-fg mt-1 text-xs font-semibold">
												Datadog Inc.
											</p>
										</div>
										<div>
											<p className="text-fg-tertiary text-xs font-semibold uppercase">
												Amount
											</p>
											<p className="text-fg mt-1 text-xs font-semibold tabular-nums">
												$14,200.00
											</p>
										</div>
										<div>
											<p className="text-fg-tertiary text-xs font-semibold uppercase">
												Due
											</p>
											<p className="text-fg mt-1 text-xs font-semibold">
												Net 30
											</p>
										</div>
									</div>

									<div className="mt-6">
										<div className="relative grid grid-cols-3 gap-2">
											<div
												aria-hidden="true"
												className="border-soft absolute top-4 right-10 left-10 border-t"
											/>
											{approvalSteps.map((node) => (
												<div
													key={node.role}
													className="relative z-10 flex flex-col items-center text-center">
													<Avatar
														size="sm"
														rounded="circle"
														className="border-bg ring-soft border-2 ring-1">
														<AvatarImage src={node.avatar} alt={node.role} />
														<AvatarFallback className="text-xs font-semibold">
															{node.initials}
														</AvatarFallback>
													</Avatar>
													<span className="text-fg mt-2 text-xs font-semibold">
														{node.role}
													</span>
													<span
														className={cn(
															"mt-0.5 text-xs font-medium",
															node.approved ? "text-success" : "text-warning"
														)}>
														{node.status}
													</span>
												</div>
											))}
										</div>
									</div>

									<div className="border-soft mt-6 flex items-center gap-2.5 border-t pt-4">
										<Button variant="strong" color="neutral" className="flex-1">
											Approve Payout
										</Button>
										<DropdownMenu>
											<DropdownMenuTrigger asChild>
												<Button variant="outline" color="neutral">
													Flag
												</Button>
											</DropdownMenuTrigger>
											<DropdownMenuContent align="end">
												<DropdownMenuItem
													onClick={() => setFlagReason("Missing PO")}>
													Missing PO
												</DropdownMenuItem>
												<DropdownMenuItem
													onClick={() => setFlagReason("Verify Amount")}>
													Verify Amount
												</DropdownMenuItem>
											</DropdownMenuContent>
										</DropdownMenu>
									</div>
								</CardContent>
							</Card>
						</div>

						<div className="order-1 lg:order-2 lg:col-span-5">
							<Eyebrow label="Approval Workflows" />
							<h3 className="heading-3 text-fg mt-4">
								Automate Multi-Step Spend &amp; Payouts
							</h3>
							<p className="text-fg-secondary mt-4 text-base leading-relaxed">
								Route invoices, vendor payouts, and expense approvals
								automatically with policy checks and multi-level sign-offs built
								in.
							</p>
							<ul className="mt-6 space-y-3">
								{[
									"Automated invoice & bill routing",
									"Policy-based spend enforcement",
									"Complete approval audit trails",
								].map((bullet) => (
									<li
										key={bullet}
										className="text-fg flex items-center gap-2.5 text-sm font-medium">
										<IconSlot
											slot="arrow-right"
											className="text-fg-secondary size-4 shrink-0"
										/>
										<span>{bullet}</span>
									</li>
								))}
							</ul>
						</div>
					</div>

					{/* Row 3: Treasury & Forecasting */}
					<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
						<div className="lg:col-span-5">
							<Eyebrow label="Treasury & Forecasting" />
							<h3 className="heading-3 text-fg mt-4">
								Monitor Cash Flow in Real Time
							</h3>
							<p className="text-fg-secondary mt-4 text-base leading-relaxed">
								Track burn rate, runway, and liquidity across every entity and
								currency from one live dashboard.
							</p>
							<ul className="mt-6 space-y-3">
								{[
									"Live multi-bank cash positioning",
									"Automated variance & anomaly alerts",
									"Rolling 13-week cash forecasts",
								].map((bullet) => (
									<li
										key={bullet}
										className="text-fg flex items-center gap-2.5 text-sm font-medium">
										<IconSlot
											slot="arrow-right"
											className="text-fg-secondary size-4 shrink-0"
										/>
										<span>{bullet}</span>
									</li>
								))}
							</ul>
						</div>

						<div className="flex min-h-80 items-center justify-center overflow-hidden rounded-lg bg-[#090A0D] p-4 sm:min-h-96 sm:p-10 lg:col-span-7">
							<Card className="border-soft w-full max-w-lg shadow-2xl">
								<CardHeader className="flex flex-wrap items-center justify-between gap-3 pb-0">
									<span className="text-fg text-xs font-semibold">
										13-Week Cash Forecast
									</span>
									<Tabs
										value={forecastScenario}
										onValueChange={(v) =>
											setForecastScenario(v as "base" | "conservative")
										}>
										<TabsList>
											<TabsTrigger value="base">Base Case</TabsTrigger>
											<TabsTrigger value="conservative">
												Conservative
											</TabsTrigger>
										</TabsList>
									</Tabs>
								</CardHeader>
								<CardContent className="pt-4">
									<div className="flex items-center gap-4 text-xs">
										<span className="text-fg-secondary flex items-center gap-1.5 font-medium">
											<span className="bg-fg inline-block h-0.5 w-3.5" />
											Projected Cash
										</span>
										<span className="text-fg-secondary flex items-center gap-1.5 font-medium">
											<span className="border-primary inline-block w-3.5 border-t-2 border-dashed" />
											Monthly Burn
										</span>
									</div>

									<div className="relative mt-4">
										<div className="border-soft bg-bg text-fg pointer-events-none absolute top-1 right-2 z-10 rounded-md border px-2.5 py-1.5 text-xs font-medium tabular-nums shadow-md">
											{forecastScenario === "base"
												? "Oct: $4.82M · 18.4 mo runway"
												: "Oct: $4.15M · 14.8 mo runway"}
										</div>

										<ChartContainer
											config={forecastChartConfig}
											className="aspect-auto h-36 w-full">
											<LineChart
												data={
													forecastScenario === "base"
														? forecastDataBase
														: forecastDataConservative
												}
												margin={{ top: 18, right: 8, left: 8, bottom: 0 }}>
												<CartesianGrid vertical={false} strokeDasharray="3 3" />
												<XAxis
													dataKey="month"
													tickLine={false}
													axisLine={false}
													tickMargin={6}
												/>
												<ChartTooltip content={<ChartTooltipContent />} />
												<Line
													type="monotone"
													dataKey="projected"
													stroke="var(--color-projected)"
													strokeWidth={2.25}
													dot={false}
												/>
												<Line
													type="monotone"
													dataKey="burn"
													stroke="var(--color-burn)"
													strokeWidth={1.5}
													strokeDasharray="4 4"
													dot={false}
												/>
											</LineChart>
										</ChartContainer>
									</div>

									<div className="border-soft mt-4 border-t pt-4">
										<div className="flex h-2 w-full overflow-hidden rounded-full">
											<div className="bg-fg h-full w-[72%]" />
											<div className="bg-primary h-full w-[18%]" />
											<div className="bg-primary-accent h-full w-[10%]" />
										</div>
										<div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium tabular-nums">
											<span className="text-fg flex items-center gap-1.5">
												<span className="bg-fg size-2 rounded-full" />
												72% USD
											</span>
											<span className="text-fg-secondary flex items-center gap-1.5">
												<span className="bg-primary size-2 rounded-full" />
												18% EUR
											</span>
											<span className="text-fg-secondary flex items-center gap-1.5">
												<span className="bg-primary-border size-2 rounded-full" />
												10% GBP
											</span>
										</div>
									</div>
								</CardContent>
							</Card>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

// ---------------------------------------------------------------------------
// 7. ROI / Metrics Section — LIGHT
// ---------------------------------------------------------------------------

const roiSparklineData = [
	{ month: "Jan", speed: 24 },
	{ month: "Jan ", speed: 38 },
	{ month: "Feb", speed: 31 },
	{ month: "Mar", speed: 54 },
	{ month: "Apr", speed: 47 },
	{ month: "Apr ", speed: 72 },
	{ month: "May", speed: 88 },
	{ month: "Jun", speed: 82 },
]

const roiChartConfig = {
	speed: {
		label: "Close Speed",
		color: "var(--color-primary)",
	},
} satisfies ChartConfig

export function AgentlabRoiSection() {
	return (
		<section
			id="roi-section"
			className="border-soft bg-bg border-t border-dashed">
			<div className="border-soft mx-4 max-w-7xl border-x border-dashed px-5 pt-16 pb-14 min-[1312px]:mx-auto sm:px-6 sm:pt-24 sm:pb-20 lg:px-10 lg:pt-28 lg:pb-24">
				<div className="mb-8">
					<Eyebrow label="ROI" />
					<h2 className="font-heading text-fg mt-3 text-2xl font-medium tracking-tight sm:text-3xl">
						Impact You Can Measure
					</h2>
				</div>

				<Card className="bg-bg border-soft overflow-hidden p-0 shadow-none">
					<div className="divide-soft grid grid-cols-1 divide-y lg:grid-cols-2 lg:divide-x lg:divide-y-0">
						{/* Left Column */}
						<div className="flex flex-col justify-between gap-8 p-5 sm:p-8">
							<div className="grid grid-cols-2 gap-4 sm:gap-8">
								<div>
									<div className="font-heading text-fg text-3xl font-medium tracking-tight">
										10x
									</div>
									<p className="text-fg-secondary mt-1 text-xs">
										Faster month-end close
									</p>
								</div>
								<div>
									<div className="font-heading text-fg text-3xl font-medium tracking-tight">
										85%
									</div>
									<p className="text-fg-secondary mt-1 text-xs">
										Less manual data entry
									</p>
								</div>
							</div>

							<div className="relative pt-2">
								<div className="border-soft bg-elevation-level1 text-fg pointer-events-none absolute top-2 right-12 z-10 rounded-md border px-2.5 py-1 text-[11px] font-medium shadow-sm">
									99.9% matched
								</div>
								<ChartContainer
									config={roiChartConfig}
									className="aspect-auto h-40 w-full sm:h-48">
									<AreaChart
										data={roiSparklineData}
										margin={{ top: 28, right: 8, left: 8, bottom: 0 }}>
										<defs>
											<linearGradient
												id="roi-primary-fill"
												x1="0"
												y1="0"
												x2="0"
												y2="1">
												<stop
													offset="0%"
													stopColor="var(--color-primary)"
													stopOpacity={0.22}
												/>
												<stop
													offset="100%"
													stopColor="var(--color-primary)"
													stopOpacity={0}
												/>
											</linearGradient>
										</defs>
										<CartesianGrid
											vertical={false}
											stroke="var(--color-soft)"
											strokeDasharray="3 3"
										/>
										<XAxis
											dataKey="month"
											tickLine={false}
											axisLine={false}
											tickMargin={8}
											ticks={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
											tick={{ fill: "var(--color-fg-tertiary)", fontSize: 11 }}
										/>
										<ReferenceLine
											x="May"
											stroke="var(--color-primary)"
											strokeOpacity={0.28}
											strokeDasharray="3 3"
										/>
										<Area
											type="monotone"
											dataKey="speed"
											stroke="var(--color-primary)"
											strokeWidth={2}
											fill="url(#roi-primary-fill)"
										/>
										<ReferenceDot
											x="May"
											y={88}
											r={4.5}
											fill="var(--color-primary)"
											stroke="var(--color-bg)"
											strokeWidth={2}
										/>
									</AreaChart>
								</ChartContainer>
							</div>
						</div>

						{/* Right Column */}
						<div className="flex flex-col justify-between gap-8 p-5 sm:p-8">
							<div>
								<h3 className="font-heading text-fg text-lg leading-snug font-medium">
									Automate your most complex, high-volume financial operations
								</h3>
								<p className="text-fg-secondary mt-2.5 text-sm leading-relaxed">
									Streamline close checklists, eliminate spreadsheet errors, and
									maintain full control across entities with real-time ledger
									updates.
								</p>
							</div>

							<div className="border-soft border-t pt-6">
								<div className="font-heading text-fg text-4xl font-medium tracking-tight">
									99.9%
								</div>
								<p className="text-fg-secondary mt-1 text-xs">
									Reconciliation accuracy across accounts
								</p>
							</div>
						</div>
					</div>
				</Card>
			</div>
		</section>
	)
}

// ---------------------------------------------------------------------------
// 8. Bento Grid Section — DARK
// ---------------------------------------------------------------------------

const integrationSteps = [
	{
		id: "sync",
		step: "Live Bank & ERP Sync",
		description:
			"Pull live balances and transactions from every bank, card, and ERP — giving your team one unified, always-current ledger.",
	},
	{
		id: "rules",
		step: "Custom Approval Rules",
		description:
			"Configure spend limits and approval chains visually — no IT needed. Set thresholds, define reviewers, and enforce policies in minutes.",
	},
	{
		id: "close",
		step: "Automated Close Checklists",
		description:
			"Automate month-end close from start to finish. Radian handles accruals, handoffs, and sign-offs so your team closes on time.",
	},
] as const

function BentoStepMicroUi({
	id,
}: {
	id: (typeof integrationSteps)[number]["id"]
}) {
	const [ruleActive, setRuleActive] = useState(true)

	if (id === "sync") {
		const stream = [
			{ label: "Enterprise Wire", amount: "+$42,500.00", positive: true },
			{ label: "AWS Infrastructure", amount: "-$3,120.50", positive: false },
			{ label: "Stripe Settlement", amount: "+$11,800.00", positive: true },
			{ label: "Linear Workspace", amount: "-$890.00", positive: false },
		]
		return (
			<div className="border-alpha mb-6 flex h-44 items-center justify-center rounded-xl border bg-[#111318] p-4">
				<div className="divide-soft-alpha w-full divide-y">
					{stream.map((tx) => (
						<div
							key={tx.label}
							className="flex items-center justify-between gap-2 py-2 text-xs first:pt-0 last:pb-0">
							<div className="flex items-center gap-2 truncate">
								<span
									className="bg-success size-1.5 shrink-0 rounded-full"
									title="Synced"
								/>
								<span className="truncate font-medium text-white">
									{tx.label}
								</span>
							</div>
							<span
								className={cn(
									"shrink-0 font-mono text-xs font-medium tabular-nums",
									tx.positive ? "text-success" : "text-white"
								)}>
								{tx.amount}
							</span>
						</div>
					))}
				</div>
			</div>
		)
	}

	if (id === "rules") {
		return (
			<div className="border-alpha mb-6 flex h-44 flex-col justify-between rounded-xl border bg-[#111318] p-4">
				<div className="flex items-center justify-between gap-2">
					<span className="text-fg-tertiary text-[11px] font-semibold tracking-wider uppercase">
						Spend Control Rule
					</span>
					<Switch
						checked={ruleActive}
						onCheckedChange={setRuleActive}
						aria-label="Toggle spend control rule"
						className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-fill3 [&>span]:bg-white"
					/>
				</div>

				<div className="border-alpha flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-[#16181F] px-3 py-2.5 text-xs">
					<span className="font-medium text-white tabular-nums">
						If Payout &gt; $10,000
					</span>
					<IconSlot slot="arrow-right" className="text-primary size-3.5" />
					<Badge className="border-primary/30 bg-primary/15 text-primary border px-2.5 py-1 text-xs font-medium shadow-none">
						Require CFO Approval
					</Badge>
				</div>

				<div className="text-fg-tertiary flex items-center justify-between text-xs">
					<span>Policy: Multi-Entity Treasury</span>
					<span className={ruleActive ? "text-primary" : "text-fg-tertiary"}>
						{ruleActive ? "Active" : "Paused"}
					</span>
				</div>
			</div>
		)
	}

	return (
		<div className="border-alpha mb-6 flex h-44 items-center justify-center gap-5 rounded-xl border bg-[#111318] p-4">
			<div className="relative flex size-20 shrink-0 items-center justify-center">
				<svg viewBox="0 0 64 64" className="size-20 -rotate-90">
					<circle
						cx="32"
						cy="32"
						r="26"
						fill="none"
						stroke="rgba(255,255,255,0.08)"
						strokeWidth="5"
					/>
					<circle
						cx="32"
						cy="32"
						r="26"
						fill="none"
						stroke="var(--color-primary)"
						strokeWidth="5"
						strokeLinecap="round"
						strokeDasharray="163.36"
						strokeDashoffset="13.07"
					/>
				</svg>
				<div className="absolute text-center leading-tight">
					<div className="text-xs font-semibold text-white tabular-nums">
						92%
					</div>
					<div className="text-fg-tertiary text-[10px] font-medium">Closed</div>
				</div>
			</div>

			<div className="flex-1 space-y-2">
				{["Bank Feeds", "Accruals", "FX Variance"].map((item) => (
					<div
						key={item}
						className="border-soft-alpha flex items-center gap-2 rounded-lg border bg-white/[0.03] px-3 py-1.5 text-xs">
						<span className="bg-primary text-primary-fg flex size-3.5 shrink-0 items-center justify-center rounded-full">
							<IconSlot slot="check" className="size-2.5" />
						</span>
						<span className="font-medium text-white">{item}</span>
					</div>
				))}
			</div>
		</div>
	)
}

const capabilityRow1 = [
	"Match invoices",
	"Close books faster",
	"Track burn rate",
	"Approve expenses",
	"Sync NetSuite",
	"Flag anomalies",
]

const capabilityRow2 = [
	"Forecast runway",
	"Manage payouts",
	"Audit trails",
	"Reconcile cards",
	"Consolidate entities",
	"Automate accruals",
]

const accountingIntegrations = [
	"NetSuite",
	"QuickBooks",
	"Xero",
	"Stripe",
	"Mercury",
	"Ramp",
]

export function AgentlabMultiModelSection() {
	return (
		<section
			id="multi-model-section"
			className="relative overflow-hidden bg-[#090A0D] text-white">
			<div className="border-soft-alpha mx-4 max-w-7xl border-x border-dashed px-5 py-14 min-[1312px]:mx-auto sm:px-6 sm:py-20 lg:px-10 lg:py-28">
				<div className="max-w-3xl">
					<Eyebrow label="How It Works" inverse />
					<h2 className="font-heading mt-5 text-2xl leading-[1.15] font-medium tracking-tight text-white sm:text-3xl lg:text-[2.5rem]">
						Discover How Radian Automates Core Finance Operations and Delivers
						Measurable Results
					</h2>
				</div>

				{/* Unified 5-Card Bento Grid */}
				<div className="border-alpha mt-14 overflow-hidden rounded-xl border">
					{/* Top 3-Column Row */}
					<div className="divide-alpha grid grid-cols-1 divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
						{integrationSteps.map((item) => (
							<div
								key={item.step}
								className="flex flex-col justify-between bg-[#0B0C0F] p-5 sm:p-8">
								<BentoStepMicroUi id={item.id} />
								<div>
									<h3 className="font-heading text-lg font-medium tracking-tight text-white">
										{item.step}
									</h3>
									<p className="text-fg-tertiary mt-2 text-sm leading-relaxed">
										{item.description}
									</p>
								</div>
							</div>
						))}
					</div>

					{/* Bottom 2-Column Row */}
					<div className="divide-alpha border-alpha grid grid-cols-1 divide-y border-t lg:grid-cols-2 lg:divide-x lg:divide-y-0">
						{/* Card 4: Multi-Entity & Currency */}
						<div className="flex flex-col justify-between bg-[#0B0C0F] p-5 sm:p-8">
							<div className="border-alpha mb-6 flex h-44 flex-col items-center justify-center gap-3 rounded-xl border bg-[#111318] p-4">
								<div className="grid w-full grid-cols-3 gap-2 sm:gap-3">
									{[
										{ code: "USD", amount: "$2.4M", active: true },
										{ code: "EUR", amount: "€840K", active: false },
										{ code: "GBP", amount: "£410K", active: false },
									].map((curr) => (
										<div
											key={curr.code}
											className={cn(
												"rounded-lg border bg-[#16181F] p-2 sm:p-3",
												curr.active ? "border-primary" : "border-alpha"
											)}>
											<div className="text-fg-tertiary text-[11px] font-semibold tracking-wider uppercase">
												{curr.code}
											</div>
											<div className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
												{curr.amount}
											</div>
										</div>
									))}
								</div>
								<span className="border-alpha rounded-full border bg-white/5 px-3 py-1 text-xs text-white tabular-nums">
									1 EUR = 1.08 USD
								</span>
							</div>
							<div>
								<h3 className="font-heading text-lg font-medium tracking-tight text-white">
									Multi-Entity &amp; Currency
								</h3>
								<p className="text-fg-tertiary mt-2 text-sm leading-relaxed">
									Consolidate financials across subsidiaries and currencies —
									USD, EUR, GBP, or JPY — with automated FX rates and
									eliminations.
								</p>
							</div>
						</div>

						{/* Card 5: Native Accounting Integrations */}
						<div className="flex flex-col justify-between bg-[#0B0C0F] p-5 sm:p-8">
							<div className="border-alpha mb-6 flex min-h-44 items-center justify-center rounded-xl border bg-[#111318] p-4">
								<div className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-3">
									{accountingIntegrations.map((name) => (
										<Tooltip key={name}>
											<TooltipTrigger asChild>
												<div className="border-alpha flex cursor-default items-center justify-between gap-2 rounded-lg border bg-[#16181F] px-3 py-2.5 text-xs">
													<span className="truncate font-medium text-white">
														{name}
													</span>
													<span
														className="bg-success size-1.5 shrink-0 rounded-full shadow-[0_0_6px_rgba(52,211,153,0.8)]"
														title="Connected"
													/>
												</div>
											</TooltipTrigger>
											<TooltipContent>Connected to {name}</TooltipContent>
										</Tooltip>
									))}
								</div>
							</div>
							<div>
								<h3 className="font-heading text-lg font-medium tracking-tight text-white">
									Native Accounting Integrations
								</h3>
								<p className="text-fg-tertiary mt-2 text-sm leading-relaxed">
									Connect Radian to the stack your finance team already uses —
									NetSuite, QuickBooks, Xero, and Stripe — in just a few clicks.
								</p>
							</div>
						</div>
					</div>
				</div>

				<div className="mt-14 w-full max-w-full space-y-3 overflow-hidden">
					<BrandMarqueeTrack items={capabilityRow1} speed={26} inverse />
					<BrandMarqueeTrack
						items={capabilityRow2}
						speed={22}
						reverse
						inverse
					/>
				</div>
			</div>
		</section>
	)
}

// ---------------------------------------------------------------------------
// 9. Industry / Solutions Section — LIGHT
// ---------------------------------------------------------------------------

const industries = [
	{
		title: "Treasury",
		description:
			"Centralize global cash positions, optimize yield, and manage liquidity across every bank account in real time.",
		slot: "lock" as const,
	},
	{
		title: "Accounts Payable",
		description:
			"Automate invoice capture, PO matching, and scheduled vendor payouts with zero duplicate payments.",
		slot: "receipt" as const,
	},
	{
		title: "Accounts Receivable",
		description:
			"Accelerate collections with automated invoicing, payment reminders, and instant cash application.",
		slot: "arrow-left-line" as const,
	},
	{
		title: "Expense Management",
		description:
			"Issue virtual cards with built-in spend limits and collect receipts automatically at the point of purchase.",
		slot: "card" as const,
	},
	{
		title: "Month-End Close",
		description:
			"Standardize close checklists, automate journal entries, and cut your monthly close cycle in half.",
		slot: "calendar-check" as const,
	},
	{
		title: "Tax & Audit",
		description:
			"Keep every receipt, approval, and ledger change organized with audit-ready documentation year-round.",
		slot: "shield" as const,
	},
]

export function AgentlabIndustrySection() {
	return (
		<section id="industry-section" className="bg-bg relative overflow-hidden">
			<div className="border-soft mx-4 max-w-7xl border-x border-dashed px-5 py-14 min-[1312px]:mx-auto sm:px-6 sm:py-20 lg:px-10 lg:py-28">
				<Eyebrow label="Solutions" />
				<h2 className="font-heading text-fg mt-4 text-2xl leading-[1.15] font-medium tracking-tight sm:text-3xl lg:text-[2.5rem]">
					Built for Every Finance Function
				</h2>

				<div className="bg-soft border-soft mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
					{industries.map((item) => (
						<div
							key={item.title}
							className="bg-bg group hover:bg-fill1 p-6 transition-colors sm:p-8">
							<div className="border-primary-border bg-primary-accent mb-5 flex h-10 w-10 items-center justify-center rounded-lg border">
								<IconSlot
									slot={item.slot}
									strokeWidth={1.5}
									className="text-primary h-5 w-5"
								/>
							</div>
							<h3 className="font-heading text-fg text-lg font-medium tracking-tight">
								{item.title}
							</h3>
							<p className="text-fg-secondary mt-2 text-sm leading-relaxed">
								{item.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

// ---------------------------------------------------------------------------
// 10. Testimonials Section — DARK
// ---------------------------------------------------------------------------

const testimonials = [
	{
		id: "zenzap",
		companyName: "ZenZap",
		headline:
			"The unified ledger simplified our multi-entity close and cut hours of manual work.",
		quote:
			"Radian brought much-needed structure to our financial operations. The unified platform makes multi-entity reporting easier to manage, audit, and scale without adding headcount.",
		statValue: "85%",
		statLabel: "Faster monthly reconciliation",
		authorName: "Colton Pond",
		authorRole: "VP of Finance",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/1.png",
		initials: "CP",
	},
	{
		id: "sparkle",
		companyName: "Sparkle",
		headline:
			"Cut our monthly reconciliation time by 85% across four global entities.",
		quote:
			"We automated bank feed matching and intercompany eliminations in the first two weeks. Our finance team now closes on business day three.",
		statValue: "3 Days",
		statLabel: "Average month-end close",
		authorName: "Elena Rostova",
		authorRole: "Head of Finance, Sparkle",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/2.png",
		initials: "ER",
	},
	{
		id: "craftgram",
		companyName: "Craftgram",
		headline:
			"Automated our entire accounts payable and approval workflow with zero glue code.",
		quote:
			"Radian saved our controllers hundreds of hours each quarter. The NetSuite sync and policy checks keep every payout compliant.",
		statValue: "10x",
		statLabel: "Faster AP approval cycles",
		authorName: "David Chen",
		authorRole: "VP of Treasury, Craftgram",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/5.png",
		initials: "DC",
	},
	{
		id: "pulse",
		companyName: "Pulse",
		headline:
			"99.9% reconciliation accuracy and real-time cash visibility across every bank.",
		quote:
			"As a regulated fintech, immutable audit trails are non-negotiable. Radian checked every compliance box from day one.",
		statValue: "99.9%",
		statLabel: "Reconciliation accuracy",
		authorName: "Sarah Jenkins",
		authorRole: "Controller, Pulse",
		avatar:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/6.png",
		initials: "SJ",
	},
]

export function AgentlabTestimonialsSection() {
	return (
		<section
			id="testimonials-section"
			className="relative overflow-hidden bg-[#090A0D] text-white">
			<div className="border-soft-alpha mx-4 max-w-7xl border-x border-dashed px-5 py-14 min-[1312px]:mx-auto sm:px-6 sm:py-20 lg:px-10 lg:py-28">
				<div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
					<div>
						<Eyebrow label="Testimonials" inverse />
						<h2 className="font-heading mt-4 text-2xl leading-[1.15] font-medium tracking-tight text-white sm:text-3xl lg:text-[2.5rem]">
							What Finance Teams Are Saying
						</h2>
					</div>
					<Button
						variant="outline"
						color="neutral"
						className="border-alpha bg-white/5 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 hover:text-white">
						<IconSlot slot="arrow-up-right" />
						<span>See All Case Studies</span>
					</Button>
				</div>

				<div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0C0F]">
					<Tabs defaultValue="zenzap">
						<TabsList
							variant="ghost"
							width="full"
							className="grid h-auto! w-full grid-cols-2 rounded-none border-b border-white/10 bg-transparent p-0 data-[orientation=horizontal]:h-auto! sm:grid-cols-4 sm:divide-x sm:divide-white/10 [&>*:nth-child(even)]:border-l [&>*:nth-child(even)]:border-white/10 [&>*:nth-child(n+3)]:border-t [&>*:nth-child(n+3)]:border-white/10 sm:[&>*:nth-child(n+3)]:border-t-0">
							{testimonials.map((item) => (
								<TabsTrigger
									key={item.id}
									value={item.id}
									className="text-fg-tertiary data-[state=active]:border-b-primary! flex h-auto! w-full items-center justify-center rounded-none! border-0! border-b-2! border-b-transparent! px-4! py-3.5! text-sm font-medium transition-colors hover:text-white data-[state=active]:rounded-none! data-[state=active]:bg-white/[0.04] data-[state=active]:text-white data-[state=active]:shadow-none">
									{item.companyName}
								</TabsTrigger>
							))}
						</TabsList>

						{testimonials.map((item) => (
							<TabsContent
								key={item.id}
								value={item.id}
								className="mt-0 p-6 lg:p-8">
								<div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
									<div className="border-alpha relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border lg:col-span-5 lg:aspect-auto lg:min-h-64">
										<img
											src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&auto=format&fit=crop&q=80"
											alt={`${item.companyName} headquarters`}
											className="absolute inset-0 h-full w-full object-cover brightness-75 contrast-110 grayscale"
										/>
										<div
											aria-hidden="true"
											className="absolute inset-0 bg-[#090A0D]/55"
										/>
										<span className="font-heading relative z-10 text-3xl font-semibold tracking-tight text-white">
											{item.companyName}
										</span>
									</div>

									<div className="flex flex-col justify-between lg:col-span-7">
										<div>
											<h3 className="font-heading text-2xl leading-snug font-medium tracking-tight text-white">
												&ldquo;{item.headline}&rdquo;
											</h3>
											<p className="text-fg-tertiary mt-3 text-sm leading-relaxed">
												{item.quote}
											</p>
										</div>

										<div className="border-alpha mt-6 flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center">
											<div className="flex items-center gap-3.5">
												<Avatar size="md" rounded="circle">
													<AvatarImage
														src={item.avatar}
														alt={item.authorName}
													/>
													<AvatarFallback className="text-xs font-semibold">
														{item.initials}
													</AvatarFallback>
												</Avatar>
												<div>
													<div className="text-sm font-semibold text-white">
														{item.authorName}
													</div>
													<div className="text-fg-tertiary text-xs">
														{item.authorRole}
													</div>
												</div>
											</div>

											<div className="text-left sm:text-right">
												<div className="font-heading text-2xl font-medium text-white tabular-nums">
													{item.statValue}
												</div>
												<div className="text-fg-tertiary text-xs">
													{item.statLabel}
												</div>
											</div>
										</div>
									</div>
								</div>
							</TabsContent>
						))}
					</Tabs>
				</div>
			</div>
		</section>
	)
}

// ---------------------------------------------------------------------------
// 11. Security Section — LIGHT
// ---------------------------------------------------------------------------

const securityFeatures = [
	{
		title: "End-to-End Encryption",
		description: "All data encrypted in transit and at rest using AES-256.",
		slot: "shield" as const,
	},
	{
		title: "Immutable Audit Trails",
		description:
			"Every transaction, edit, and approval is timestamped and logged.",
		slot: "lock" as const,
	},
	{
		title: "Role-Based Access",
		description:
			"Granular permissions for finance teams, approvers, and external auditors.",
		slot: "users" as const,
	},
]

const complianceBadges = ["SOC 2 Type II", "PCI DSS", "ISO 27001"]

export function AgentlabSecuritySection() {
	return (
		<section id="security-section" className="bg-bg relative overflow-hidden">
			<div className="border-soft mx-4 max-w-7xl border-x border-dashed px-5 py-14 min-[1312px]:mx-auto sm:px-6 sm:py-20 lg:px-10 lg:py-28">
				<div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
					<div className="lg:col-span-4">
						<Eyebrow label="Compliance" />
						<h2 className="font-heading text-fg mt-4 text-2xl leading-[1.15] font-medium tracking-tight sm:text-3xl lg:text-[2.5rem]">
							Bank-Grade Security Standards
						</h2>
						<div className="mt-6 flex flex-wrap gap-2">
							{complianceBadges.map((badge) => (
								<span
									key={badge}
									className="border-soft bg-fill1 text-fg-secondary inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium">
									<IconSlot
										slot="shield"
										strokeWidth={1.75}
										className="text-primary size-3.5"
									/>
									<span>{badge}</span>
								</span>
							))}
						</div>
					</div>

					<div className="divide-soft border-soft bg-bg grid grid-cols-1 divide-y overflow-hidden rounded-xl border sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-8">
						{securityFeatures.map((item) => (
							<div key={item.title} className="p-6">
								<IconSlot
									slot={item.slot}
									strokeWidth={1.5}
									className="text-fg mb-4 h-5 w-5"
								/>
								<h3 className="text-fg text-sm font-semibold">{item.title}</h3>
								<p className="text-fg-secondary mt-1.5 text-sm leading-relaxed">
									{item.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}

// ---------------------------------------------------------------------------
// 12. FAQ Section — LIGHT
// ---------------------------------------------------------------------------

const faqs = [
	{
		value: "faq-0",
		question: "How Does Radian Automate Month-End Close?",
		answer:
			"Radian connects directly to your bank feeds, cards, and ERP to match transactions, flag variances, and automate accruals and close checklists in real time.",
	},
	{
		value: "faq-1",
		question: "How Does Radian Protect Financial Data?",
		answer:
			"All financial data is encrypted with TLS 1.3 in transit and AES-256 at rest, backed by SOC 2, PCI DSS, and ISO 27001 controls plus immutable audit trails.",
	},
	{
		value: "faq-2",
		question: "Can We Integrate Radian with Our Existing ERP?",
		answer:
			"Yes. Radian offers native two-way integrations for NetSuite, QuickBooks, Xero, Stripe, and major corporate banks and card programs.",
	},
	{
		value: "faq-3",
		question: "Does Radian Support Multi-Entity Consolidation?",
		answer:
			"Yes. Consolidate financials across subsidiaries and currencies (USD, EUR, GBP, JPY) with automated FX rates and intercompany eliminations.",
	},
	{
		value: "faq-4",
		question: "What Kind of Support and SLA Do You Provide?",
		answer:
			"Enterprise plans include a 99.9% uptime SLA, dedicated finance onboarding specialists, and priority support.",
	},
]

export function AgentlabFaqSection() {
	return (
		<section id="faq" className="border-soft bg-bg border-t border-dashed">
			<div className="border-soft mx-4 max-w-7xl border-x border-dashed px-5 py-14 min-[1312px]:mx-auto sm:px-6 sm:py-20 lg:px-10 lg:py-28">
				<div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
					<div className="lg:col-span-5">
						<Eyebrow label="FAQs" />
						<h2 className="font-heading text-fg mt-4 text-2xl leading-[1.15] font-medium tracking-tight sm:text-3xl lg:text-[2.5rem]">
							Have questions? Find answers
						</h2>
						<p className="text-fg-secondary mt-4 text-base leading-relaxed">
							Everything you need to know about the Radian platform, security
							protocols, ERP integrations, and deployment options.
						</p>
						<Button variant="outline" color="neutral" className="mt-6">
							Contact Support
						</Button>
					</div>

					<div className="lg:col-span-7">
						<Accordion
							type="single"
							collapsible
							defaultValue="faq-0"
							className="w-full space-y-3">
							{faqs.map((faq) => (
								<AccordionItem
									key={faq.value}
									value={faq.value}
									className="shadow-none">
									<AccordionTrigger className="justify-between gap-4 text-left text-base font-medium">
										{faq.question}
									</AccordionTrigger>
									<AccordionContent className="text-fg-secondary text-sm leading-relaxed">
										{faq.answer}
									</AccordionContent>
								</AccordionItem>
							))}
						</Accordion>
					</div>
				</div>
			</div>
		</section>
	)
}

// ---------------------------------------------------------------------------
// 13. Final CTA Banner — DARK
// ---------------------------------------------------------------------------

export function AgentlabCtaBanner() {
	return (
		<section
			id="cta-banner"
			className="relative overflow-hidden bg-[#090A0D] text-white">
			<div
				aria-hidden="true"
				className="bg-primary/20 pointer-events-none absolute top-1/2 left-1/2 h-96 w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
			/>
			<div className="border-soft-alpha relative z-10 mx-4 max-w-7xl border-x border-dashed px-5 py-14 min-[1312px]:mx-auto sm:px-6 sm:py-20 lg:px-10 lg:py-28">
				<div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
					<div className="lg:col-span-6">
						<h2 className="font-heading text-2xl leading-[1.15] font-medium tracking-tight text-white sm:text-3xl lg:text-[2.5rem]">
							Ready to Automate your Workflow?
						</h2>
					</div>
					<div className="flex flex-col items-start lg:col-span-6">
						<p className="text-fg-tertiary text-base leading-relaxed">
							Deploy intelligent agents, eliminate repetitive manual steps,
							reduce operational costs, and deliver results faster than ever
							before.
						</p>
						<div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
							<Button
								variant="outline"
								color="neutral"
								className="w-full sm:w-auto">
								<IconSlot slot="arrow-right" />
								<span>Talk to Sales</span>
							</Button>
							<Button className="w-full sm:w-auto">View Pricing</Button>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

// ---------------------------------------------------------------------------
// 14. Footer — DARK
// ---------------------------------------------------------------------------

const footerColumns = [
	{
		title: "Main",
		links: [
			{ label: "Product", href: "#product" },
			{ label: "About", href: "#problem-section" },
			{ label: "Pricing", href: "#roi-section" },
			{ label: "Case Study", href: "#testimonials-section" },
			{ label: "Blog", href: "#faq" },
			{ label: "Contact", href: "#cta-banner" },
		],
	},
	{
		title: "Useful",
		links: [
			{ label: "Industry", href: "#industry-section" },
			{ label: "Security", href: "#security-section" },
			{ label: "Integrations", href: "#multi-model-section" },
			{ label: "Changelog", href: "#product" },
			{ label: "FAQ", href: "#faq" },
		],
	},
	{
		title: "Others",
		links: [
			{ label: "Privacy Policy", href: "#security-section" },
			{ label: "Terms & Conditions", href: "#security-section" },
			{ label: "Cookie Policy", href: "#security-section" },
			{ label: "Waitlist", href: "#cta-banner" },
		],
	},
	{
		title: "Social",
		links: [
			{ label: "X", href: "https://x.com" },
			{ label: "LinkedIn", href: "https://linkedin.com" },
			{ label: "GitHub", href: "https://github.com" },
			{ label: "Discord", href: "https://discord.com" },
		],
	},
]

export function AgentlabFooter() {
	return (
		<footer
			id="footer"
			className="border-soft-alpha border-t bg-[#090A0D] text-white">
			<div className="border-soft-alpha mx-4 max-w-7xl border-x border-dashed px-5 pt-12 pb-8 min-[1312px]:mx-auto sm:px-6 sm:pt-16 sm:pb-12 lg:px-16 lg:pt-20 lg:pb-16">
				<div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
					<div className="flex flex-col justify-between lg:w-[400px] lg:shrink-0">
						<div>
							<a
								href="#hero-section"
								className="inline-flex items-center transition-opacity hover:opacity-85">
								<RadianLogo inverse />
							</a>
							<p className="text-fg-tertiary mt-4 max-w-xs text-sm font-medium">
								Automating treasury, reconciliation, and month-end close for
								modern B2B finance teams.
							</p>
						</div>
						<p className="text-fg-tertiary mt-8 text-xs lg:mt-10">
							&copy; {new Date().getFullYear()} Radian. All rights reserved.
						</p>
					</div>

					<div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-10 lg:flex-1">
						{footerColumns.map((col) => (
							<div key={col.title}>
								<p className="font-heading text-xs font-medium text-white">
									{col.title}
								</p>
								<ul className="mt-3.5 space-y-2 text-sm md:space-y-2.5">
									{col.links.map((link) => (
										<li key={link.label}>
											<a
												href={link.href}
												className="text-fg-tertiary -mx-2 inline-flex h-8 items-center p-2 transition-colors hover:text-white md:mx-0 md:inline md:h-auto md:p-0">
												{link.label}
											</a>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>

				<Divider className="border-soft-alpha mt-12 sm:mt-14" />
				<div className="text-fg-tertiary mt-6 flex flex-col justify-between gap-2 text-xs sm:flex-row sm:items-center">
					<span>Enterprise AI Agent Infrastructure</span>
					<span>SOC 2 • GDPR • HIPAA Ready</span>
				</div>
			</div>
		</footer>
	)
}

// ---------------------------------------------------------------------------
// Page Entry
// ---------------------------------------------------------------------------

export default function LandingPage() {
	return (
		<div
			id="page"
			className="bg-bg text-fg font-body min-h-screen w-full max-w-full overflow-x-hidden antialiased [contain:inline-size]">
			<AgentlabAnnouncementBar />
			<AgentlabNavbar />
			<main>
				<AgentlabHeroSection />
				<AgentlabLogoMarquee />
				<AgentlabProblemSection />
				<AgentlabSolutionSection />
				<AgentlabRoiSection />
				<AgentlabMultiModelSection />
				<AgentlabIndustrySection />
				<AgentlabTestimonialsSection />
				<AgentlabSecuritySection />
				<AgentlabFaqSection />
				<AgentlabCtaBanner />
			</main>
			<AgentlabFooter />
		</div>
	)
}
