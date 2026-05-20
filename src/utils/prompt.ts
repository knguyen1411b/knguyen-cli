import { checkbox, input, select } from '@inquirer/prompts'

import { featureConfigs, featureKeys } from '../config/features.js'
import { isTemplateName } from '../config/templates.js'
import type { ScaffoldOptions, TemplateName } from '../types/scaffold.js'

export async function resolveTemplate(templateArg: string | undefined): Promise<TemplateName> {
    if (templateArg && isTemplateName(templateArg)) {
        return templateArg
    }

    if (templateArg && !isTemplateName(templateArg)) {
        throw new Error(`Invalid template: ${templateArg}`)
    }

    return (await select({
        message: 'Select a template:',
        choices: [
            { name: 'Next.js', value: 'nextjs' },
            { name: 'NestJS', value: 'nestjs' }
        ]
    })) as TemplateName
}

export async function resolveProjectName(projectNameArg?: string): Promise<string> {
    if (projectNameArg?.trim()) {
        return projectNameArg.trim()
    }

    const projectName = await input({
        message: 'Enter project name:',
        validate: value => (value.trim() ? true : 'Project name cannot be empty')
    })

    return projectName.trim()
}

export async function resolveFeatureOptionsFromCommand(command: {
    getOptionValueSource: (key: string) => string | undefined
    opts: () => Record<string, unknown>
}): Promise<ScaffoldOptions> {
    const hasFeatureFlags = featureKeys.some(feature => command.getOptionValueSource(feature) === 'cli')

    if (!hasFeatureFlags) {
        const selected = await checkbox({
            message: 'Select components (Space to toggle, Enter to continue):',
            choices: featureKeys.map(feature => ({
                name: featureConfigs[feature].label,
                value: feature,
                checked: true
            }))
        })
        const selectedValues = new Set(selected)

        return mapFeatures(feature => selectedValues.has(feature))
    }

    const options = command.opts()
    return mapFeatures(feature => Boolean(options[feature]))
}

function mapFeatures(resolver: (feature: keyof ScaffoldOptions) => boolean): ScaffoldOptions {
    return {
        prettier: resolver('prettier'),
        husky: resolver('husky'),
        docker: resolver('docker'),
        githubActions: resolver('githubActions')
    }
}
