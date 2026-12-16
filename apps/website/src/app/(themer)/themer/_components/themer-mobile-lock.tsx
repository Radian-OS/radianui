import { Lock, Unlock } from "lucide-react"
import { IconButton } from "@/styles/default/ui/button"
import { areAllThemerSettingsLocked, useThemerStore } from "@/lib/themer-store"

export function ThemerMobileLock() {
	const locked = useThemerStore(areAllThemerSettingsLocked)
	const toggleAllLocks = useThemerStore((state) => state.toggleAllLocks)

	return (
		<IconButton
			size="md"
			type="button"
			variant="ghost"
			color="neutral"
			className="text-fg-secondary shrink-0"
			aria-label="Lock all theme settings"
			aria-pressed={locked}
			title={locked ? "Unlock all theme settings" : "Lock all theme settings"}
			onClick={toggleAllLocks}>
			{locked ? <Lock /> : <Unlock />}
		</IconButton>
	)
}
