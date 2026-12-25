"use client"

import {
	AcmeCloudSidebarCard,
	ExportCompleteAlertCard,
	KaelinProfileCard,
	SyncingDelayedAlertCard,
	UserProfileMenuCard,
	VerificationCodeRow,
} from "./left-column-cards"
import {
	AnnaProfileMenuCard,
	ColorFillPickerCard,
	GradientFillCard,
	MajorCitiesTempCard,
	SocialActionBar,
	USMarketsOverviewCard,
	UnlockGiftCard,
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

export default function HeroComponentShowcase() {
	// Temporary: overflow-x-auto and no right-edge fade so all showcase cards are visible for inspection
	// Neutralize global `button { transform: translateZ(0) }` inside the showcase to avoid ~190 GPU layers
	return (
		<div className="relative mx-auto w-full max-w-[1440px] overflow-x-auto px-5 pt-5 pb-8 [contain:layout_style] [&_button]:transform-none [&_button]:[backface-visibility:visible]">
			<div className="flex w-max flex-col gap-4">
				{/* Top Row: 8 Equal-Height Cards */}
				<div className="flex items-stretch gap-4 [&>*]:[contain-intrinsic-size:380px_396px] [&>*]:[content-visibility:auto]">
					<ScreenTimeCard />
					<PriceRangeCard />
					<LiveUsersCard />
					<SprintPlanningCard />
					<StorePerformanceCard />
					<SalesVolumeCard />
					<TrafficSourceCard />
					<AdvancedFiltersCard />
				</div>

				{/* Bottom Bento Grid */}
				<div className="flex items-start gap-4 [&>*]:[contain-intrinsic-size:320px_912px] [&>*]:[content-visibility:auto]">
					{/* Far-Left Column (280px): Color Fill Picker & Anna Profile Menu */}
					<div className="flex w-[280px] shrink-0 flex-col gap-4">
						<ColorFillPickerCard />
						<AnnaProfileMenuCard />
					</div>

					{/* Mid-Left Block (756px): Major Cities Temp over Gradient/Social/Unlock (280px) + US Markets (460px) */}
					<div className="flex w-[756px] shrink-0 flex-col gap-4">
						<MajorCitiesTempCard />
						<div className="flex items-start gap-4">
							<div className="flex w-[280px] shrink-0 flex-col gap-4">
								<GradientFillCard />
								<SocialActionBar />
								<UnlockGiftCard />
							</div>
							<USMarketsOverviewCard />
						</div>
					</div>

					{/* Center-Left Column (320px): Profile Menu, Export Alert, Kaelin Card, OTP, Syncing Alert */}
					<div className="flex w-[320px] shrink-0 flex-col gap-4">
						<UserProfileMenuCard />
						<ExportCompleteAlertCard />
						<KaelinProfileCard />
						<VerificationCodeRow />
						<SyncingDelayedAlertCard />
					</div>

					{/* Center Column (280px): Acme Cloud Sidebar */}
					<AcmeCloudSidebarCard />

					{/* Center-Right Bento Grid (1256px): Date+Time, Status, Conversion/Upload, Working Hours/Seraphina, Draft Proposal, Full-Year Activity, 5-Step Order Stepper */}
					<div className="grid shrink-0 grid-cols-[320px_284px_284px_320px] items-start gap-4">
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

						<div className="col-start-1 row-span-3 row-start-2 flex flex-col gap-4">
							<WorkingHoursCard />
							<SeraphinaProfileCard />
						</div>

						<div className="col-start-2 row-start-2">
							<DraftProposalUploadCard />
						</div>

						<div className="col-span-3 col-start-2 row-start-3">
							<ActivityHeatmapCard />
						</div>

						<div className="col-span-3 col-start-2 row-start-4">
							<OrderStepperCard />
						</div>
					</div>

					{/* Far-Right Column (436px): Spending Breakdown Donut & No Reviews Empty State */}
					<div className="flex w-[436px] shrink-0 flex-col gap-4">
						<SpendingBreakdownCard />
						<NoReviewsEmptyCard />
					</div>
				</div>
			</div>
		</div>
	)
}
