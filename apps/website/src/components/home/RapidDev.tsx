import React from "react"
import { Dot } from "lucide-react"
import {
	Card7Visual,
	CreditCardUsageVisual,
	DesignCodeVisual,
	LibraryDocsVisual,
} from "@/components/home/rapid-dev/client-only-visuals"
import { Badge, BadgeDot } from "@/registry/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/ui/tabs"
import DiagonalDivider from "./SvgDivider"
import { Card8Canvas } from "./rapid-dev/card-8-canvas"

const data = [
	{ label: "Designer", value: "designer" },
	{ label: "Developer", value: "developer" },
] as const

const RapidDev = () => {
	return (
		<section
			aria-labelledby="rapid-development-title"
			className="bg-bg relative z-30 mx-auto w-full max-w-[1440px]">
			<div className="border-soft mx-auto flex w-full max-w-360 flex-col overflow-hidden border border-t-0">
				<div className="flex flex-col gap-4 px-5 py-16 sm:gap-6 sm:px-10 lg:px-15 lg:py-30">
					<Badge color="primary" size="lg" variant="soft">
						<BadgeDot className="bg-primary" />
						Built for Speed &amp; Scale
					</Badge>
					<div className="w-full lg:w-[950px]">
						<h2
							id="rapid-development-title"
							className="heading-3 text-[24px] leading-[36px] font-medium md:text-[36px] md:leading-[44px] lg:text-[40px] lg:leading-[52px]">
							A complete React &amp; Tailwind UI foundation.{" "}
							<span className="heading-3 text-fg-secondary text-[24px] leading-[36px] font-medium md:text-[36px] md:leading-[44px] lg:text-[40px] lg:leading-[52px]">
								Open-source components, a{" "}
								<span className="bg-[linear-gradient(90deg,var(--color-primary)_72.12%,color-mix(in_oklch,var(--color-primary),white_25%)_88.94%)] bg-clip-text text-transparent">
									Figma UI Kit
								</span>
								, and reusable UI blocks built for modern and AI-assisted
								workflows.
							</span>
						</h2>
					</div>
				</div>

				<div className="border-soft flex flex-col overflow-hidden border-y lg:flex-row">
					<div className="border-soft isolate min-w-0 flex-1 overflow-hidden border-b lg:border-r lg:border-b-0">
						<div className="flex w-full flex-1 flex-col px-5 py-10 sm:px-10 sm:py-12 lg:px-15 lg:py-20">
							<h3 className="heading-5 text-[16px] leading-7 font-medium tracking-[-0.18px] sm:text-[18px] sm:leading-8">
								Matching Figma UI Kit.
							</h3>
							<p className="heading-5 text-fg-secondary text-[16px] leading-7 font-medium tracking-[-0.18px] sm:text-[18px] sm:leading-8">
								Over 2,000+ components and 1,000+ assets built with auto layout
								and Figma slots, synced to the React library.
							</p>
						</div>
						<div className="relative h-[240px] w-full overflow-hidden md:h-[414px] lg:h-[430px]">
							<div className="w-[125%] origin-top-left scale-80 overflow-hidden focus:ring-0 focus:outline-none md:w-[111.11%] md:scale-90 lg:w-full lg:scale-100">
								<Card8Canvas className="" />
							</div>
							<div className="pointer-events-none absolute right-0 bottom-0 left-0 h-[120px] bg-[linear-gradient(0deg,#FFF_0%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(0deg,oklch(0.144_0.003_264.025)_0%,oklch(0.144_0.003_264.025/0)_100%)]" />
							<div className="pointer-events-none absolute top-0 right-0 bottom-0 w-[80px] bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,#FFF_100%)] sm:w-[150px] md:w-[400px] lg:w-[200px] dark:bg-[linear-gradient(90deg,oklch(0.144_0.003_264.025/0)_0%,oklch(0.144_0.003_264.025)_100%)]" />
						</div>
					</div>
					<div className="min-w-0 overflow-hidden lg:flex-1">
						<div className="flex w-full flex-col px-5 py-10 sm:px-10 sm:py-12 lg:w-[520px] lg:px-15 lg:py-20">
							<h3 className="heading-5 text-[16px] leading-7 font-medium tracking-[-0.18px] sm:text-[18px] sm:leading-8">
								50+ React &amp; Tailwind Components.
							</h3>
							<p className="heading-5 text-fg-secondary text-[16px] leading-7 font-medium tracking-[-0.18px] sm:text-[18px] sm:leading-8">
								Accessible, documented UI primitives you can copy and paste into
								your codebase instead of regenerating from scratch.
							</p>
						</div>
						<div
							className="relative h-[260px] overflow-hidden md:h-[414px] lg:h-[449px]"
							data-nosnippet>
							<div className="shrink-0 origin-top-left scale-95 px-5 focus:ring-0 focus:outline-none sm:scale-120 sm:px-10 md:scale-150 md:px-7 lg:scale-140 lg:px-11">
								<LibraryDocsVisual />
							</div>
							<div className="pointer-events-none absolute right-0 bottom-0 left-0 h-[120px] bg-[linear-gradient(0deg,#FFF_0%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(0deg,oklch(0.144_0.003_264.025)_0%,oklch(0.144_0.003_264.025/0)_100%)]" />
							<div className="pointer-events-none absolute top-0 right-0 bottom-0 w-[80px] bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,#FFF_100%)] sm:w-[150px] md:w-[400px] lg:w-[200px] dark:bg-[linear-gradient(90deg,oklch(0.144_0.003_264.025/0)_0%,oklch(0.144_0.003_264.025)_100%)]" />
						</div>
					</div>
				</div>

				<DiagonalDivider className="hidden sm:block" />
				<DiagonalDivider
					className="block sm:hidden"
					height={32}
					viewBox="0 0 1440 32"
				/>

				<div className="bg-fill1 border-soft flex flex-col border-t lg:flex-row">
					<div className="border-soft border-b lg:flex-1 lg:border-r lg:border-b-0">
						<div className="flex w-full flex-col px-5 py-10 sm:px-10 sm:py-12 lg:w-[520px] lg:px-15 lg:py-20">
							<h3 className="heading-5 text-[16px] leading-7 font-medium tracking-[-0.18px] sm:text-[18px] sm:leading-8">
								Clean, Predictable Props
							</h3>
							<p className="heading-5 text-fg-secondary text-[16px] leading-7 font-medium tracking-[-0.18px] sm:text-[18px] sm:leading-8">
								Every React component uses consistent props and variants, making
								customization straightforward for developers and AI tools alike.
							</p>
						</div>
						<div
							className="relative flex h-[260px] justify-center overflow-hidden md:h-[414px] lg:h-[430px]"
							data-nosnippet>
							<div className="shrink-0 origin-top scale-75 pt-2 focus:ring-0 focus:outline-none sm:scale-90 sm:pt-4 md:scale-100">
								<CreditCardUsageVisual />
							</div>
							<div className="pointer-events-none absolute right-0 bottom-0 left-0 h-[180px] bg-[linear-gradient(0deg,#FFF_0%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(0deg,oklch(0.144_0.003_264.025)_0%,oklch(0.144_0.003_264.025/0)_100%)]" />
						</div>
					</div>
					<div className="lg:flex-1">
						<div className="flex w-full flex-col px-5 py-10 sm:px-10 sm:py-12 lg:w-[520px] lg:px-15 lg:py-20">
							<h3 className="heading-5 text-[16px] leading-7 font-medium tracking-[-0.18px] sm:text-[18px] sm:leading-8">
								Ready for AI Coding Tools
							</h3>
							<p className="heading-5 text-fg-secondary text-[16px] leading-7 font-medium tracking-[-0.18px] sm:text-[18px] sm:leading-8">
								Point Cursor, Claude Code, or Gemini to Radian&apos;s components
								and CLI so AI builds on a real UI library instead of raw markup.
							</p>
						</div>

						<div
							className="relative flex h-[260px] justify-center overflow-hidden md:h-[420px] lg:h-[430px]"
							data-nosnippet>
							<div className="origin-top scale-90 focus:ring-0 focus:outline-none sm:scale-100">
								<Card7Visual />
							</div>
						</div>
					</div>
				</div>

				<Tabs
					aria-label="Design and development animations"
					className="border-soft gap-0 border-y"
					defaultValue={data[0].value}>
					<div className="flex flex-col justify-between gap-3 px-5 py-12 sm:px-10 sm:py-16 lg:flex-row lg:px-15 lg:py-25">
						<h3 className="heading-5 w-full text-[20px] leading-7 font-medium tracking-[-0.24px] sm:text-[24px] sm:leading-9 lg:w-[612px]">
							Seamless Design-to-Code Sync.{" "}
							<span className="text-fg-secondary">
								Variables and tokens in Figma Design File and Code use the same
								semantic for smooth development experience
							</span>
						</h3>

						<TabsList
							aria-label="Select animation"
							className="hidden h-auto items-center gap-1 overflow-visible bg-transparent p-0 lg:flex lg:self-end"
							variant="ghost">
							<TabsTrigger
								className="text-fg-tertiary data-[state=active]:text-fg h-auto rounded-none p-0 text-base data-[state=active]:bg-transparent"
								value="designer">
								Designer
							</TabsTrigger>
							<Dot aria-hidden="true" size={24} />
							<TabsTrigger
								className="text-fg-tertiary data-[state=active]:text-fg h-auto rounded-none p-0 text-base data-[state=active]:bg-transparent"
								value="developer">
								Developer
							</TabsTrigger>
						</TabsList>
					</div>

					<TabsList
						aria-label="Select animation"
						className="rounded-none p-0 lg:hidden"
						width="full">
						{data.map((item) => (
							<TabsTrigger
								className="rounded-none"
								key={item.value}
								value={item.value}>
								{item.label}
							</TabsTrigger>
						))}
					</TabsList>

					{data.map(({ value }) => (
						<TabsContent className="rounded-none" key={value} value={value}>
							<div className="contents" data-nosnippet>
								<DesignCodeVisual type={value} />
							</div>
						</TabsContent>
					))}
				</Tabs>

				<DiagonalDivider className="hidden sm:block" />
				<DiagonalDivider
					className="block sm:hidden"
					height={32}
					viewBox="0 0 1440 32"
				/>
			</div>
		</section>
	)
}

export default RapidDev
