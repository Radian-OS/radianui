"use client"

import * as React from "react"
import Link from "next/link"
import { css } from "@emotion/css"
import { useWebsiteTheme } from "@/components/website-theme-provider"
import { THEMER_BRAND_PRESETS } from "@/lib/themer-brand-presets-data"
import { useThemerStore } from "@/lib/themer-store"
import { DEFAULT_CONFIG } from "@/registry/config"
import { cn } from "@/lib/utils"
import { IconSlot } from "@/registry/icon/icon-library"
import { Button } from "@/registry/ui/button"
import { HeroThemerToolbar } from "./hero-themer-toolbar"
import {
	AcmeCloudSidebarCard,
	ExportCompleteAlertCard,
	KaelinProfileCard,
	UserProfileMenuCard,
	VerificationCodeRow,
} from "./left-column-cards"
import {
	ColorFillPickerCard,
	MajorCitiesTempCard,
	SocialActionBar,
	USMarketsOverviewCard,
} from "./left-extended-cards"
import {
	ConversionIntegrityCard,
	DragDropUploadCard,
	NoReviewsEmptyCard,
	SpendingBreakdownCard,
} from "./right-extended-cards"
import {
	ActivityHeatmapCard,
	DateTimePickerCard,
	DraftProposalUploadCard,
	OrderStepperCard,
	SeraphinaProfileCard,
	StatusFilterCard,
	WorkingHoursCard,
} from "./right-grid-cards"
import {
	AdvancedFiltersCard,
	LiveUsersCard,
	PriceRangeCard,
	SalesVolumeCard,
	ScreenTimeCard,
	SprintPlanningCard,
	StorePerformanceCard,
	TrafficSourceCard,
} from "./top-row-cards"

type PopInStyle = React.CSSProperties & {
	"--pop-in-delay": string
}

function ShowcasePopIn({
	delay,
	className,
	children,
}: {
	delay: number
	className?: string
	children: React.ReactNode
}) {
	const style: PopInStyle = { "--pop-in-delay": `${delay}s` }

	return (
		<div className={cn("hero-showcase-pop-in", className)} style={style}>
			{children}
		</div>
	)
}

const topRowMarqueeTrack = css`
	@keyframes hero-top-row-marquee {
		from {
			transform: translate3d(0, 0, 0);
		}
		to {
			transform: translate3d(-50%, 0, 0);
		}
	}
	animation: hero-top-row-marquee 120s linear infinite;
	will-change: transform;

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`

const TOP_ROW_ITEMS = [
	{ key: "screen-time", delay: 0.18, Component: ScreenTimeCard },
	{ key: "price-range", delay: 0.46, Component: PriceRangeCard },
	{ key: "live-users", delay: 0.06, Component: LiveUsersCard },
	{ key: "sprint-planning", delay: 0.62, Component: SprintPlanningCard },
	{ key: "store-performance", delay: 0.28, Component: StorePerformanceCard },
	{ key: "sales-volume", delay: 0.72, Component: SalesVolumeCard },
	{ key: "traffic-source", delay: 0.38, Component: TrafficSourceCard },
	{ key: "advanced-filters", delay: 0.54, Component: AdvancedFiltersCard },
] as const

const TopRowCardsTrack = React.memo(function TopRowCardsTrack({
	ariaHidden,
}: {
	ariaHidden?: boolean
}) {
	return (
		<div
			aria-hidden={ariaHidden || undefined}
			className="flex shrink-0 items-stretch gap-4 pr-4">
			{TOP_ROW_ITEMS.map(({ key, delay, Component }) =>
				ariaHidden ? (
					<Component key={key} />
				) : (
					<ShowcasePopIn key={key} delay={delay} className="flex shrink-0">
						<Component />
					</ShowcasePopIn>
				)
			)}
		</div>
	)
})

export default function HeroComponentShowcase() {
	const params = useThemerStore((s) => s.params)
	const setParams = useThemerStore((s) => s.setParams)
	const resetParams = useThemerStore((s) => s.resetParams)
	const { activeTheme, selectTheme, customThemeConfig, applyCustomTheme } =
		useWebsiteTheme()
	const [customized, setCustomized] = React.useState(
		() => customThemeConfig !== null
	)
	const syncedThemeRef = React.useRef<string | null>(
		customThemeConfig !== null ? activeTheme : null
	)
	const prevCustomThemeRef = React.useRef(customThemeConfig)

	// Keep themer store synced with the active website brand preset so the toolbar displays its picked values.
	React.useEffect(() => {
		const clearedByNavbar =
			prevCustomThemeRef.current !== null && customThemeConfig === null
		prevCustomThemeRef.current = customThemeConfig

		if (syncedThemeRef.current === activeTheme && !clearedByNavbar) return
		syncedThemeRef.current = activeTheme
		setCustomized(false)
		if (activeTheme === "radian") {
			resetParams()
		} else {
			setParams({
				...DEFAULT_CONFIG,
				style: "default",
				...THEMER_BRAND_PRESETS[activeTheme],
			})
		}
	}, [activeTheme, customThemeConfig, resetParams, setParams])

	React.useEffect(() => {
		if (!customized) return
		applyCustomTheme(params)
	}, [customized, params, applyCustomTheme])

	const handleCustomize = React.useCallback(
		(source: "primary" | "base" | "other" = "other") => {
			if (customized) return
			// Only seed monochrome defaults when starting from Radian Default; active brand presets already populate the store.
			if (activeTheme === "radian") {
				if (source === "primary") {
					setParams({ baseColor: "neutral-gray" })
				} else if (source === "base") {
					setParams({ primaryColor: "neutral" })
				} else {
					setParams({ primaryColor: "neutral", baseColor: "neutral-gray" })
				}
			}
			setCustomized(true)
		},
		[activeTheme, customized, setParams]
	)

	const handleReset = React.useCallback(() => {
		syncedThemeRef.current = "radian"
		resetParams()
		setCustomized(false)
		selectTheme("radian")
	}, [resetParams, selectTheme])

	return (
		<div className="relative w-full">
			<HeroThemerToolbar
				activeTheme={activeTheme}
				customized={customized}
				onCustomize={handleCustomize}
				onSelectTheme={selectTheme}
				onReset={handleReset}
			/>

			{/* Neutralize global `button { transform: translateZ(0) }` inside the showcase to avoid ~190 GPU layers */}
			<div className="flex w-full flex-col gap-4 overflow-x-clip pt-2 pb-8 [contain:layout_style] [&_button]:transform-none [&_button]:[backface-visibility:visible]">
				{/* Top Row: GPU-Composited CSS Marquee (no CSS variables in keyframes) */}
				<div className="w-full overflow-x-clip">
					<div className={cn("flex w-max items-stretch", topRowMarqueeTrack)}>
						<TopRowCardsTrack />
						<TopRowCardsTrack ariaHidden />
					</div>
				</div>

				{/* Bottom Row: Side-to-Side Bento Grid */}
				<div className="w-full overflow-x-clip px-4">
					<div className="flex w-max items-stretch gap-4">
						{/* Col 1: Profile Menu, Export Alert, Kaelin Card, Verification Code */}
						<div className="flex w-78 shrink-0 flex-col justify-between gap-4">
							<ShowcasePopIn delay={0}>
								<UserProfileMenuCard />
							</ShowcasePopIn>
							<ShowcasePopIn delay={0.5}>
								<ExportCompleteAlertCard />
							</ShowcasePopIn>
							<ShowcasePopIn delay={0.3}>
								<KaelinProfileCard />
							</ShowcasePopIn>
							<ShowcasePopIn delay={0.7}>
								<VerificationCodeRow />
							</ShowcasePopIn>
						</div>

						{/* Col 2: Acme Cloud Sidebar */}
						<ShowcasePopIn delay={0.58} className="flex min-h-0 shrink-0">
							<AcmeCloudSidebarCard />
						</ShowcasePopIn>

						{/* Right Bento Area */}
						<div className="grid shrink-0 grid-cols-[calc(var(--spacing)*80)_calc(var(--spacing)*71)_calc(var(--spacing)*71)_calc(var(--spacing)*80)] items-stretch gap-4">
							<ShowcasePopIn
								delay={0.22}
								className="col-span-2 col-start-1 row-start-1">
								<DateTimePickerCard />
							</ShowcasePopIn>

							<ShowcasePopIn
								delay={0.1}
								className="col-start-3 row-span-2 row-start-1">
								<StatusFilterCard />
							</ShowcasePopIn>

							<div className="col-start-4 row-span-2 row-start-1 flex flex-col gap-4">
								<ShowcasePopIn delay={0.56}>
									<ConversionIntegrityCard />
								</ShowcasePopIn>
								<ShowcasePopIn delay={0.34} className="flex flex-1">
									<DragDropUploadCard />
								</ShowcasePopIn>
							</div>

							<div className="col-start-1 row-span-2 row-start-2 flex flex-col justify-between gap-4">
								<ShowcasePopIn delay={0.76}>
									<WorkingHoursCard />
								</ShowcasePopIn>
								<ShowcasePopIn delay={0.42}>
									<ExportCompleteAlertCard />
								</ShowcasePopIn>
								<ShowcasePopIn delay={0.16}>
									<DraftProposalUploadCard />
								</ShowcasePopIn>
								<ShowcasePopIn delay={0.64}>
									<SocialActionBar />
								</ShowcasePopIn>
							</div>

							<ShowcasePopIn
								delay={0.48}
								className="col-start-2 row-start-2 flex items-start">
								<DraftProposalUploadCard />
							</ShowcasePopIn>

							<div className="col-span-3 col-start-2 row-start-3 flex items-stretch gap-4">
								<ShowcasePopIn delay={0.28} className="flex min-w-0 flex-1">
									<MajorCitiesTempCard />
								</ShowcasePopIn>
								<ShowcasePopIn delay={0.8} className="flex shrink-0">
									<ColorFillPickerCard />
								</ShowcasePopIn>
							</div>
						</div>

						{/* Right Extension: Matches Top Row Width Across Densities */}
						<div className="flex w-241 shrink-0 flex-col justify-between gap-4">
							<div className="flex items-stretch gap-4">
								<ShowcasePopIn delay={0.16} className="flex shrink-0">
									<USMarketsOverviewCard />
								</ShowcasePopIn>
								<ShowcasePopIn delay={0.52} className="flex min-w-0 flex-1">
									<SpendingBreakdownCard />
								</ShowcasePopIn>
							</div>
							<ShowcasePopIn delay={0.34}>
								<ActivityHeatmapCard />
							</ShowcasePopIn>
							<ShowcasePopIn delay={0.66}>
								<OrderStepperCard />
							</ShowcasePopIn>
						</div>

						<div className="flex w-116.5 shrink-0 flex-col gap-4">
							<ShowcasePopIn delay={0.24}>
								<SeraphinaProfileCard />
							</ShowcasePopIn>
							<ShowcasePopIn delay={0.6} className="flex flex-1">
								<NoReviewsEmptyCard />
							</ShowcasePopIn>
						</div>
					</div>
				</div>
			</div>

			<div className="flex justify-center pt-2 pb-6">
				<Button
					asChild
					variant="outline"
					color="neutral"
					size="lg"
					className="px-4">
					<Link href="/themer" prefetch={false}>
						<IconSlot slot="palette" className="text-fg-secondary" />
						Customize in Theme Editor
					</Link>
				</Button>
			</div>
		</div>
	)
}
