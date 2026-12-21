"use client"

import { useTheme } from "next-themes"
import { Toaster, type ToasterProps, toast } from "sonner"
import { Button } from "@/registry/ui/button"

const ToastExpand = () => {
	const { theme = "system" } = useTheme()

	const showToast = () => {
		toast("Toast Title", {
			toasterId: "expanded",
			description: "Toast Description Message",
			action: {
				label: "Upgrade",
				onClick: () => console.log("Upgrade clicked!"),
			},
			duration: 2000,
		})
	}

	return (
		<div className="flex flex-col gap-4">
			<Toaster id="expanded" expand theme={theme as ToasterProps["theme"]} />
			<div className="flex gap-2">
				<Button
					variant="outline"
					color="neutral"
					className="flex-1 sm:w-[140px]"
					onClick={showToast}>
					Expand
				</Button>
			</div>
		</div>
	)
}

export default ToastExpand
