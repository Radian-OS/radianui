export default function Background({
	children,
}: {
	children?: React.ReactNode
	topPosition?: string
}) {
	return (
		<div className="relative w-full px-4 md:px-5">
			<div className="pointer-events-none absolute -inset-x-4 top-0 z-[25] mx-auto hidden h-full w-full max-w-[1440px] md:-inset-x-5 lg:block">
				<div className="relative mx-auto h-full max-w-[1440px] px-4 md:px-5">
					<div className="bg-soft absolute top-0 left-0 z-30 h-full w-px" />
					<div className="bg-soft absolute top-0 right-0 z-30 h-full w-px" />
				</div>
			</div>

			<div className="relative z-30 w-full">{children}</div>
		</div>
	)
}
