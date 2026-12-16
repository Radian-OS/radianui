"use client"

import React from "react"
import { Plus, X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/ui/avatar"
import { Badge } from "@/registry/ui/badge"
import { CompactButton } from "@/registry/ui/button"
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from "@/registry/ui/dropdown-menu"

const PEOPLE = [
	{
		name: "Grace",
		initials: "GH",
		image:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/1.png",
	},
	{
		name: "Ritchie",
		initials: "DR",
		image:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/2.png",
	},
	{
		name: "Margaret",
		initials: "MH",
		image:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/3.png",
	},
	{
		name: "Brendan",
		initials: "BE",
		image:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/4.png",
	},
	{
		name: "Carmack",
		initials: "JC",
		image:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/5.png",
	},
	{
		name: "Stallman",
		initials: "RS",
		image:
			"https://cdn.jsdelivr.net/gh/Radian-os/radian-resources@v1.0.2/packages/uncompressed-avatars/src/6.png",
	},
]

function BadgeInteractiveExample() {
	const [selected, setSelected] = React.useState<string[]>([
		"Carmack",
		"Ritchie",
	])

	const add = (label: string) => {
		setSelected((prev) => (prev.includes(label) ? prev : [...prev, label]))
	}

	const remove = (label: string) => {
		setSelected((prev) => prev.filter((p) => p !== label))
	}

	const getPerson = (name: string) =>
		PEOPLE.find((person) => person.name === name)!

	return (
		<div className="flex flex-col items-start gap-3">
			<div className="flex flex-wrap items-center gap-2">
				{selected.map((label) => {
					const person = getPerson(label)

					return (
						<Badge key={label} color="neutral" variant="outline" size="lg">
							<Avatar
								size="3xs"
								rounded="circle"
								className="bg-info border-soft border">
								<AvatarImage src={person.image} alt={person.name} />
								<AvatarFallback>{person.initials}</AvatarFallback>
							</Avatar>
							{person.name}
							<CompactButton
								aria-label={`Remove ${person.name}`}
								size="sm"
								variant="ghost"
								color="neutral"
								className="[&>svg]:!h-3.5! !p-0 [&>svg]:!w-3.5"
								onClick={() => remove(person.name)}>
								<X />
							</CompactButton>
						</Badge>
					)
				})}

				<DropdownMenu indicatorPosition="right">
					<DropdownMenuTrigger asChild>
						<CompactButton
							aria-label="Add person"
							size="md"
							variant="outline"
							color="neutral">
							<Plus />
						</CompactButton>
					</DropdownMenuTrigger>

					<DropdownMenuContent>
						{PEOPLE.map((person) => (
							<DropdownMenuCheckboxItem
								key={person.name}
								onSelect={(e) => e.preventDefault()}
								checked={selected.includes(person.name)}
								onCheckedChange={(checked) =>
									checked ? add(person.name) : remove(person.name)
								}>
								<Avatar
									size="3xs"
									rounded="circle"
									className="bg-info border-soft border">
									<AvatarImage src={person.image} alt={person.name} />
									<AvatarFallback>{person.initials}</AvatarFallback>
								</Avatar>
								<span className="text-sm">{person.name}</span>
							</DropdownMenuCheckboxItem>
						))}
					</DropdownMenuContent>
				</DropdownMenu>
			</div>

			<div className="text-fg-secondary text-sm">
				Click + to add people. Click × to remove.
			</div>
		</div>
	)
}

export default BadgeInteractiveExample
