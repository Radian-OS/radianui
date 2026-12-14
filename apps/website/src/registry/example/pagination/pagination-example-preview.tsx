import React from "react"
import {
	ChevronFirst,
	ChevronLast,
	ChevronLeft,
	ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { IconButton } from "@/registry/ui/button"
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
} from "@/registry/ui/pagination"

function PaginationExamplePreview() {
	return (
		<div className="flex items-center justify-center">
			<Pagination>
				<PaginationContent>
					<PaginationItem>
						<IconButton
							aria-label="First Page"
							color="neutral"
							variant="ghost"
							asChild
							disabled>
							<Link href="#">
								<ChevronFirst className="text-fg-secondary rtl:rotate-180" />
							</Link>
						</IconButton>
					</PaginationItem>
					<PaginationItem>
						<IconButton
							aria-label="Previous Page"
							color="neutral"
							variant="ghost"
							asChild
							disabled>
							<Link href="#">
								<ChevronLeft className="text-fg-secondary rtl:rotate-180" />
							</Link>
						</IconButton>
					</PaginationItem>
					<PaginationItem>
						<IconButton
							aria-label="Page 1"
							color="neutral"
							variant="ghost"
							asChild>
							<Link href="#">1</Link>
						</IconButton>
					</PaginationItem>
					<PaginationItem>
						<IconButton
							aria-label="Page 2"
							color="neutral"
							variant="outline"
							asChild>
							<Link href="#">2</Link>
						</IconButton>
					</PaginationItem>
					<PaginationItem>
						<IconButton
							aria-label="Page 3"
							color="neutral"
							variant="ghost"
							asChild>
							<Link href="#">3</Link>
						</IconButton>
					</PaginationItem>
					<PaginationItem>
						<PaginationEllipsis />
					</PaginationItem>
					<PaginationItem>
						<IconButton
							aria-label="Page 8"
							color="neutral"
							variant="outline"
							asChild>
							<Link href="#">8</Link>
						</IconButton>
					</PaginationItem>
					<PaginationItem>
						<IconButton
							aria-label="Next Page"
							color="neutral"
							variant="ghost"
							asChild>
							<Link href="#">
								<ChevronRight className="text-fg-secondary rtl:rotate-180" />
							</Link>
						</IconButton>
					</PaginationItem>
					<PaginationItem>
						<IconButton
							aria-label="Last Page"
							color="neutral"
							variant="ghost"
							asChild>
							<Link href="#">
								<ChevronLast className="text-fg-secondary rtl:rotate-180" />
							</Link>
						</IconButton>
					</PaginationItem>
				</PaginationContent>
			</Pagination>
		</div>
	)
}

export default PaginationExamplePreview
