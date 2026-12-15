"use client"

import React, { useState } from "react"
import {
	ChevronFirst,
	ChevronLast,
	ChevronLeft,
	ChevronRight,
} from "lucide-react"
import { IconButton } from "@/registry/ui/button"
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
} from "@/registry/ui/pagination"

const TOTAL_PAGES = 8

function getPages(currentPage: number): (number | "ellipsis")[] {
	if (currentPage <= 3) return [1, 2, 3, "ellipsis", TOTAL_PAGES]
	if (currentPage >= TOTAL_PAGES - 2)
		return [1, "ellipsis", TOTAL_PAGES - 2, TOTAL_PAGES - 1, TOTAL_PAGES]
	return [
		1,
		"ellipsis",
		currentPage - 1,
		currentPage,
		currentPage + 1,
		"ellipsis",
		TOTAL_PAGES,
	]
}

function PaginationExamplePreview() {
	const [currentPage, setCurrentPage] = useState(2)
	const pages = getPages(currentPage)

	return (
		<div className="flex items-center justify-center">
			<Pagination>
				<PaginationContent>
					<PaginationItem>
						<IconButton
							aria-label="First Page"
							color="neutral"
							variant="ghost"
							disabled={currentPage === 1}
							onClick={() => setCurrentPage(1)}>
							<ChevronFirst className="text-fg-secondary rtl:rotate-180" />
						</IconButton>
					</PaginationItem>
					<PaginationItem>
						<IconButton
							aria-label="Previous Page"
							color="neutral"
							variant="ghost"
							disabled={currentPage === 1}
							onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>
							<ChevronLeft className="text-fg-secondary rtl:rotate-180" />
						</IconButton>
					</PaginationItem>
					{pages.map((page, index) => (
						<PaginationItem
							key={page === "ellipsis" ? `ellipsis-${index}` : page}>
							{page === "ellipsis" ? (
								<PaginationEllipsis />
							) : (
								<IconButton
									aria-label={`Page ${page}`}
									aria-current={currentPage === page ? "page" : undefined}
									color="neutral"
									variant={currentPage === page ? "outline" : "ghost"}
									onClick={() => setCurrentPage(page)}>
									{page}
								</IconButton>
							)}
						</PaginationItem>
					))}
					<PaginationItem>
						<IconButton
							aria-label="Next Page"
							color="neutral"
							variant="ghost"
							disabled={currentPage === TOTAL_PAGES}
							onClick={() =>
								setCurrentPage((p) => Math.min(TOTAL_PAGES, p + 1))
							}>
							<ChevronRight className="text-fg-secondary rtl:rotate-180" />
						</IconButton>
					</PaginationItem>
					<PaginationItem>
						<IconButton
							aria-label="Last Page"
							color="neutral"
							variant="ghost"
							disabled={currentPage === TOTAL_PAGES}
							onClick={() => setCurrentPage(TOTAL_PAGES)}>
							<ChevronLast className="text-fg-secondary rtl:rotate-180" />
						</IconButton>
					</PaginationItem>
				</PaginationContent>
			</Pagination>
		</div>
	)
}

export default PaginationExamplePreview
