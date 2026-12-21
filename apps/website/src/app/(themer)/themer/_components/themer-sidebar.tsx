"use client"

import { useState } from "react"

import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/registry/ui/sidebar"
import { Button } from "@/registry/ui/button"
import { ChevronRight, Component, RotateCcw, Shuffle } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/ui/tabs"
import { ScrollArea } from "@/registry/ui/scroll-area"
import { useThemerPreset } from "@/lib/themer-preset"
import { useThemerStore } from "@/lib/themer-store"
import { THEMER_COMPONENTS } from "./component-settings/themer-components"
import { RadianIcon } from "./icons"
import { ThemerFundamentals } from "./themer-fundamentals"

export function ThemerSettings() {
	const [selectedComponent, setSelectedComponent] = useState("Button")
	const [params] = useThemerPreset()

	return (
		<Tabs
			defaultValue="fundamentals"
			className="flex min-h-0 flex-1 flex-col gap-0">
			<div className="border-border shrink-0 border-b p-2">
				<TabsList width="full" aria-label="Themer settings">
					<TabsTrigger value="fundamentals">Fundamentals</TabsTrigger>
					<TabsTrigger value="components">Components</TabsTrigger>
				</TabsList>
			</div>
			<TabsContent value="fundamentals" className="flex min-h-0 flex-col">
				<SidebarContent className="overflow-hidden">
					<ScrollArea type="auto" className="min-h-0 flex-1 pb-2">
						<ThemerFundamentals />
					</ScrollArea>
				</SidebarContent>
			</TabsContent>
			<TabsContent value="components" className="flex min-h-0 flex-col">
				<SidebarContent className="overflow-hidden">
					<ScrollArea type="auto" className="min-h-0 flex-1">
						<SidebarGroup className="py-3">
							<SidebarMenu>
								{THEMER_COMPONENTS.map(({ name, configKey, Settings }) => {
									const hasOverrides =
										params.components[configKey] !== undefined
									return (
										<SidebarMenuItem key={name}>
											<Settings>
												<SidebarMenuButton
													type="button"
													size="sm"
													isActive={selectedComponent === name}
													aria-pressed={selectedComponent === name}
													onClick={() => setSelectedComponent(name)}
													className="h-10 px-3 text-[13px] font-medium">
													<Component className="size-4" aria-hidden="true" />
													<span className="flex items-center gap-1">
														{name}
														{hasOverrides && (
															<>
																<span
																	aria-hidden="true"
																	className="bg-primary size-[5px] shrink-0 rounded-full"
																/>
																<span className="sr-only">
																	Has component overrides
																</span>
															</>
														)}
													</span>
													<ChevronRight
														className="text-fg-tertiary! ml-auto size-4.5!"
														aria-hidden="true"
													/>
												</SidebarMenuButton>
											</Settings>
										</SidebarMenuItem>
									)
								})}
							</SidebarMenu>
						</SidebarGroup>
					</ScrollArea>
				</SidebarContent>
			</TabsContent>
		</Tabs>
	)
}

export function ThemerSidebar() {
	const shuffleFundamentals = useThemerStore(
		(state) => state.shuffleFundamentals
	)
	const resetParams = useThemerStore((state) => state.resetParams)

	return (
		<Sidebar
			collapsible="none"
			className="border-border hidden h-full shrink-0 border-r sm:flex">
			<SidebarHeader className="border-border flex h-11 shrink-0 flex-row items-center justify-start gap-2 border-b px-3 py-2">
				<RadianIcon />
				<span className="text-fg text-sm font-medium">Radian themer</span>
			</SidebarHeader>
			<ThemerSettings />
			<SidebarFooter className="border-border flex flex-row gap-2 border-t px-3 py-2">
				<Button
					type="button"
					size="sm"
					variant="outline"
					className="flex-1"
					color="neutral"
					aria-keyshortcuts="s"
					onClick={shuffleFundamentals}>
					<Shuffle className="text-fg-secondary size-4" />
					Shuffle all
				</Button>
				<Button
					type="button"
					size="sm"
					variant="outline"
					className="w-fit"
					color="neutral"
					onClick={resetParams}>
					<RotateCcw className="text-fg-secondary size-4" />
					Reset
				</Button>
			</SidebarFooter>
		</Sidebar>
	)
}
