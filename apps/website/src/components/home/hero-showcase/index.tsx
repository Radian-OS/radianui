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

const TopRowCardsTrack = React.memo(function TopRowCardsTrack({
	ariaHidden,
}: {
	ariaHidden?: boolean
}) {
	return (
		<div
			aria-hidden={ariaHidden || undefined}
			className="flex shrink-0 items-stretch gap-4 pr-4">
			<ScreenTimeCard />
			<PriceRangeCard />
			<LiveUsersCard />
			<SprintPlanningCard />
			<StorePerformanceCard />
			<SalesVolumeCard />
			<TrafficSourceCard />
			<AdvancedFiltersCard />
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
			<div className="flex w-full flex-col gap-4 overflow-hidden pt-2 pb-8 [contain:layout_style] [&_button]:transform-none [&_button]:[backface-visibility:visible]">
				{/* Top Row: GPU-Composited CSS Marquee (no CSS variables in keyframes) */}
				<div className="w-full overflow-hidden">
					<div className={cn("flex w-max items-stretch", topRowMarqueeTrack)}>
						<TopRowCardsTrack />
						<TopRowCardsTrack ariaHidden />
					</div>
				</div>

				{/* Bottom Row: Side-to-Side Bento Grid */}
				<div className="w-full overflow-hidden px-4">
					<div className="flex w-max items-stretch gap-4">
						{/* Col 1: Profile Menu, Export Alert, Kaelin Card, Verification Code */}
						<div className="flex w-78 shrink-0 flex-col justify-between gap-4">
							<UserProfileMenuCard />
							<ExportCompleteAlertCard />
							<KaelinProfileCard />
							<VerificationCodeRow />
						</div>

						{/* Col 2: Acme Cloud Sidebar */}
						<AcmeCloudSidebarCard />

						{/* Right Bento Area */}
						<div className="grid shrink-0 grid-cols-[calc(var(--spacing)*80)_calc(var(--spacing)*71)_calc(var(--spacing)*71)_calc(var(--spacing)*80)] items-stretch gap-4">
							<div className="col-span-2 col-start-1 row-start-1">
								<DateTimePickerCard />
							</div>

							<div className="col-start-3 row-span-2 row-start-1">
								<StatusFilterCard />
							</div>

							<div className="col-start-4 row-span-2 row-start-1 flex flex-col gap-4">
								<ConversionIntegrityCard />
								<DragDropUploadCard />
							</div>

							<div className="col-start-1 row-span-2 row-start-2 flex flex-col justify-between gap-4">
								<WorkingHoursCard />
								<ExportCompleteAlertCard />
								<DraftProposalUploadCard />
								<SocialActionBar />
							</div>

							<div className="col-start-2 row-start-2 flex items-start">
								<DraftProposalUploadCard />
							</div>

							<div className="col-span-3 col-start-2 row-start-3 flex items-stretch gap-4">
								<MajorCitiesTempCard />
								<ColorFillPickerCard />
							</div>
						</div>

						{/* Right Extension: Matches Top Row Width Across Densities */}
						<div className="flex w-241 shrink-0 flex-col justify-between gap-4">
							<div className="flex items-stretch gap-4">
								<USMarketsOverviewCard />
								<SpendingBreakdownCard />
							</div>
							<ActivityHeatmapCard />
							<OrderStepperCard />
						</div>

						<div className="flex w-116.5 shrink-0 flex-col gap-4">
							<SeraphinaProfileCard />
							<NoReviewsEmptyCard />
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
