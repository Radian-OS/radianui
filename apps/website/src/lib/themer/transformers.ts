import { transformAvatarCode } from "./transform-avatar"
import { transformBadgeCode } from "./transform-badge"
import { transformButtonCode } from "./transform-button"
import { transformCheckboxCode } from "./transform-checkbox"
import { transformInputCode } from "./transform-input"

export interface RegistryFile {
	name: string
	content: string
	type: string
}

export interface RegistryItem {
	name: string
	description?: string
	dependencies?: string[]
	registryDependencies?: string[]
	files: RegistryFile[]
	type: string
}

export type ComponentTransformer<T = unknown> = (
	sourceCode: string,
	config: T
) => string

export const COMPONENT_TRANSFORMERS: Record<
	string,
	ComponentTransformer<any>
> = {
	button: transformButtonCode,
	badge: transformBadgeCode,
	checkbox: transformCheckboxCode,
	avatar: transformAvatarCode,
	input: transformInputCode,
}
