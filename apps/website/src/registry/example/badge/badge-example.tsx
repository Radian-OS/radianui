import React from "react"
import { Bookmark, Plus, X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/ui/avatar"
import { Badge, BadgeDot } from "@/registry/ui/badge"

function BadgeExamplePreview() {
	return (
		<div className="flex flex-wrap items-center justify-center gap-3">
			<Badge
				size="sm"
				className="rounded-full"
				variant="strong"
				color="success">
				New
			</Badge>
			<Badge color="neutral" variant="outline" size="md">
				<BadgeDot />
				Neutral
			</Badge>
			<Badge color="error" variant="strong">
				Close
				<X />
			</Badge>
			<Badge className="rounded-full" color="neutral" variant="outline">
				44
			</Badge>
			<Badge className="rounded-full p-1" color="neutral" variant="outline">
				<Plus />
			</Badge>
			<Badge className="rounded-full" color="primary" variant="strong">
				24
			</Badge>
			<Badge color="primary">
				<Bookmark />
				Bookmark
			</Badge>
			<Badge
				variant="outline"
				color="neutral"
				className="rounded-full py-1 pr-2 pl-1">
				<Avatar
					size="3xs"
					rounded="circle"
					className="bg-info border-soft border">
					<AvatarImage
						src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/2.png"
						alt="Samuel"
					/>
					<AvatarFallback>S</AvatarFallback>
				</Avatar>
				Samuel
			</Badge>
		</div>
	)
}

export default BadgeExamplePreview
