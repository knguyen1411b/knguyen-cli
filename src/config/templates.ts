import type { TemplateName } from '../types/scaffold.js'

export const templates: TemplateName[] = ['nextjs', 'nestjs']

export function isTemplateName(value: string): value is TemplateName {
    return templates.includes(value as TemplateName)
}
