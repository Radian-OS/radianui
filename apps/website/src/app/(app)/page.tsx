import { ArrowRight } from "lucide-react"
import Link from "next/link"
import DiagonalDivider from "@/components/home/SvgDivider"
import CTASection from "@/components/home/cta-section"
import DeferredHomeSection from "@/components/home/deferred-home-section"
import FAQSection from "@/components/home/faq-section"
import Footer from "@/components/home/footer"
import HeroActionButtons from "@/components/home/hero-action-buttons"
import HeroComponentShowcase from "@/components/home/hero-showcase"
import BrandSection from "@/components/home/new/brand-section"
import { RotatingWords } from "@/components/home/rotating-words"
import VideoDialogPreview from "@/components/home/video/video-dialog-preview"
import { JsonLd } from "@/components/seo/json-ld"
import { getHomepageStructuredData } from "@/lib/structured-data"
import { BorderBeam } from "@/registry/animated/border-beam"
import { Badge } from "@/registry/ui/badge"

export default function Page() {
	return (
		<>
			<JsonLd
				id="homepage-structured-data"
				data={getHomepageStructuredData()}
			/>
			<main className="min-h-screen w-full overflow-x-hidden">
				<section aria-labelledby="home-page-title">
					<div className="relative w-full px-4 md:px-5">
						<div className="relative z-30 flex flex-col items-center justify-center gap-10 pt-15 md:pt-30">
							<div className="flex max-w-250 flex-col items-center justify-center">
								<Link
									href="/docs/getting-started/changelog"
									prefetch={false}
									className="relative inline-flex rounded-full focus:outline-none">
									<Badge
										color="primary"
										className="h-8 gap-1.5 rounded-full py-1 pl-1"
										size="lg"
										variant="soft">
										<Badge
											color="primary"
											className="rounded-full"
											variant="strong">
											New Version
										</Badge>
										Read Changelog
										<ArrowRight className="size-3.5" />
									</Badge>
									<BorderBeam size={50} />
								</Link>
								<h1
									id="home-page-title"
									className="heading-1 dark:from-fg dark:to-fg-secondary not-dark:text-fg mt-6 bg-clip-text text-center text-transparent dark:bg-gradient-to-b">
									Open-Source React Components and Figma Design System
								</h1>
								<p className="text-fg-secondary mt-7 w-full max-w-[640px] text-center text-base font-normal md:mt-10 md:text-lg">
									A complete production-ready React components library, UI
									blocks, and Figma UI Kit and design system for{" "}
									<RotatingWords
										interval={4000}
										words={["Designers", "Developers", "Startups", "Agencies"]}
										className="text-fg text-base font-medium md:text-lg"
									/>
								</p>
							</div>
							<div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
								<HeroActionButtons />
							</div>
						</div>

						<HeroShowcaseWithBeams />
					</div>
				</section>

				<BrandSection />
				<DeferredHomeSection section="rapid-dev" minHeight={2400} />
				<DeferredHomeSection section="components" minHeight={760} />

				<DeferredHomeSection section="carousel" minHeight={1800} />

				<DeferredHomeSection section="playground" minHeight={1300} />

				<div className="mx-auto w-full max-w-360" aria-hidden="true">
					<div className="border-soft w-full overflow-clip border-t border-b lg:border-r lg:border-l">
						<DiagonalDivider />
					</div>
				</div>

				<section
					aria-labelledby="home-video-demo-caption"
					className="bg-bg relative z-30 mx-auto w-full max-w-[1440px]">
					<div className="border-soft mx-auto flex w-full max-w-360 justify-center border border-y-0 px-5 py-16 sm:px-10 lg:px-15 lg:py-24">
						<figure className="relative flex w-full justify-center">
							<figcaption id="home-video-demo-caption" className="sr-only">
								Watch the Radian UI component library and design system demo
								video.
							</figcaption>
							<div className="bg-primary/45 dark:bg-primary/60 pointer-events-none absolute top-1/2 left-1/2 z-0 hidden aspect-video w-[85%] max-w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px] lg:blur-[120px] dark:block" />
							<div className="relative z-10 flex w-full justify-center">
								<VideoDialogPreview />
							</div>
						</figure>
					</div>
				</section>

				<div className="mx-auto w-full max-w-360" aria-hidden="true">
					<div className="border-soft w-full overflow-clip border-t border-b lg:border-r lg:border-l">
						<DiagonalDivider />
					</div>
				</div>

				<DeferredHomeSection section="ui-blocks" minHeight={1400} />

				<div className="mx-auto w-full max-w-360" aria-hidden="true">
					<div className="border-soft w-full overflow-clip border-t border-b lg:border-r lg:border-l">
						<DiagonalDivider />
					</div>
				</div>
				<FAQSection />

				<CTASection />
			</main>

			<Footer />
		</>
	)
}

function HeroShowcaseWithBeams() {
	return (
		<figure
			aria-labelledby="home-demo-caption"
			className="relative -mx-4 mt-[40px] flex w-[calc(100%+2rem)] justify-center md:-mx-5 md:w-[calc(100%+2.5rem)] lg:mt-[80px]">
			<figcaption id="home-demo-caption" className="sr-only">
				Interactive showcase of Radian UI components and design system widgets.
			</figcaption>
			<div className="relative z-35 w-full">
				<div className="relative z-20 flex justify-center">
					<HeroComponentShowcase />
				</div>
			</div>
		</figure>
	)
}
