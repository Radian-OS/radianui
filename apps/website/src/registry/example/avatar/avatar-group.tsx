import { Avatar, AvatarFallback, AvatarImage } from "@/registry/ui/avatar"

export const people = [
	{
		name: "Noah Brooks",
		image:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/1.png",
	},
	{
		name: "Liam Reed",
		image:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/2.png",
	},
	{
		name: "Ethan Cole",
		image:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/3.png",
	},
	{
		name: "Ava Patel",
		image:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/4.png",
	},
	{
		name: "Mia Chen",
		image:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/5.png",
	},
]

// Utility function to get the initials of a name
function getInitials(name: string) {
	const parts = name.trim().split(" ")
	if (parts.length === 1) {
		return parts[0][0]?.toUpperCase() ?? ""
	}
	return (
		(parts[0][0]?.toUpperCase() ?? "") +
		(parts[parts.length - 1][0]?.toUpperCase() ?? "")
	)
}

export default function AvatarGroup() {
	return (
		<div className="flex -space-x-2.5">
			{people.map((person) => (
				<Avatar
					size="sm"
					rounded="circle"
					className="bg-info border-bg border-4 hover:z-10"
					key={person.name}>
					<AvatarImage src={person.image} alt={person.name} />
					<AvatarFallback>{getInitials(person.name)}</AvatarFallback>
				</Avatar>
			))}
			<Avatar
				size="sm"
				rounded="circle"
				className="bg-info border-bg border-4 hover:z-10">
				<AvatarFallback className="text-sm font-semibold">+9</AvatarFallback>
			</Avatar>
		</div>
	)
}
