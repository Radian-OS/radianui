import { GitBranch } from "lucide-react"
import Link from "next/link"
import { Button } from "@/registry/ui/button"

export default function BrandLogosHeroActions() {
	return (
		<>
			<Button
				asChild
				size="lg"
				className="bg-elevation-level1/20 dark:hover:bg-fill2/40 hover:bg-fill2/40 w-full backdrop-blur-md sm:w-fit"
				variant="outline"
				color="neutral">
				<Link href="/docs/getting-started/resources">View all resources</Link>
			</Button>
			<Button asChild variant="glossy" className="w-full sm:w-fit" size="lg">
				<Link
					href="https://github.com/Radian-os/radian-resources/tree/main/packages/brand-logos"
					target="_blank"
					rel="noreferrer">
					<GitBranch />
					View source
				</Link>
			</Button>
		</>
	)
}
