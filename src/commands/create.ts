import type { Command } from 'commander'

import { resolveFeatureOptionsFromCommand, resolveProjectName, resolveTemplate } from '../utils/prompt.js'
import { scaffoldProject } from '../utils/scaffold.js'

export function registerCreateCommand(program: Command): void {
    program
        .command('create')
        .description('Create new project')
        .argument('[project-name]')
        .option('-t, --template <template>', 'Template name: nextjs | nestjs')
        .option('--no-prettier', 'Exclude prettier config')
        .option('--no-husky', 'Exclude husky + lint-staged')
        .option('--no-docker', 'Exclude Docker files')
        .option('--no-github-actions', 'Exclude GitHub Actions workflow')
        .action(async (projectNameArg, cliOptions, command) => {
            const projectName = await resolveProjectName(projectNameArg)
            const template = await resolveTemplate(cliOptions.template)
            const options = await resolveFeatureOptionsFromCommand(command)
            await scaffoldProject(projectName, template, options)
        })
}
