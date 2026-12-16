import { transformIconSlots } from "./transform-icon-slots"

export function formatCode(code: string) {
	code = transformIconSlots(code)
	code = code
		.replaceAll("@/registry/ui/", "@/components/ui/")
		.replaceAll("@/registry/hooks/", "@/hooks/")
	return code
}
