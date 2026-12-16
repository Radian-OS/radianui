import React from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/ui/avatar"
import { Badge } from "@/registry/ui/badge"

const BadgeAvatarExample = () => {
	return (
		<div className="flex flex-wrap items-center justify-center gap-3">
			<Badge
				className="rounded-full py-1 pr-2 pl-1"
				variant="outline"
				color="neutral">
				<Avatar
					size="3xs"
					rounded="circle"
					className="bg-info border-soft border">
					<AvatarImage
						src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/1.png"
						alt="Jean Marine"
					/>
					<AvatarFallback>JM</AvatarFallback>
				</Avatar>
				Jean Marine
			</Badge>
			<Badge className="rounded-full py-1 pr-2 pl-1" variant="soft">
				<Avatar
					size="3xs"
					rounded="circle"
					className="bg-info border-soft border">
					<AvatarImage
						src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/2.png"
						alt="Jean Marine"
					/>
					<AvatarFallback>JM</AvatarFallback>
				</Avatar>
				Jean Marine
			</Badge>
			<Badge
				className="rounded-full py-1 pr-2 pl-1"
				variant="outline"
				color="primary">
				<Avatar
					size="3xs"
					rounded="circle"
					className="bg-info border-soft border">
					<AvatarImage
						src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/3.png"
						alt="Jean Marine"
					/>
					<AvatarFallback>JM</AvatarFallback>
				</Avatar>
				Jean Marine
			</Badge>
			<Badge
				className="rounded-full py-1 pr-2 pl-1"
				variant="strong"
				color="primary">
				<Avatar
					size="3xs"
					rounded="circle"
					className="bg-info border-soft border">
					<AvatarImage
						src="https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/4.png"
						alt="Jean Marine"
					/>
					<AvatarFallback>JM</AvatarFallback>
				</Avatar>
				Jean Marine
			</Badge>
		</div>
	)
}

export default BadgeAvatarExample
