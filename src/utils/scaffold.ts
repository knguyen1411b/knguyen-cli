import { confirm } from '@inquirer/prompts'
import fs from 'fs-extra'
import path from 'node:path'

import { featureConfigs, featureKeys } from '../config/features.js'
import type { FeatureKey, ScaffoldOptions, TemplateName } from '../types/scaffold.js'

export async function scaffoldProject(
    projectName: string,
    template: TemplateName,
    options: ScaffoldOptions
): Promise<void> {
    const cwd = process.cwd()
    const targetDir = path.resolve(cwd, projectName)
    const templateDir = path.resolve(import.meta.dirname, '..', '..', 'templates', template)

    if (!(await fs.pathExists(templateDir))) {
        throw new Error(`Template not found: ${template}`)
    }

    if (await fs.pathExists(targetDir)) {
        const shouldOverwrite = await confirm({
            message: `Directory "${projectName}" already exists. Overwrite it?`,
            default: false
        })

        if (!shouldOverwrite) {
            console.log('Project creation cancelled.')
            return
        }

        await fs.emptyDir(targetDir)
    } else {
        await fs.mkdirp(targetDir)
    }

    await fs.copy(templateDir, targetDir)
    await removeDisabledFeatures(targetDir, options)

    console.log(`\nProject created successfully: ${projectName}`)
    console.log(`Template: ${template}`)
    console.log('\nNext steps:')
    console.log(`  cd ${projectName}`)
    console.log('  pnpm install')
    console.log('  pnpm dev')
}

async function removeDisabledFeatures(targetDir: string, options: ScaffoldOptions): Promise<void> {
    const disabledFeatures = featureKeys.filter(feature => !options[feature])

    for (const feature of disabledFeatures) {
        const config = featureConfigs[feature]
        for (const file of config.files) {
            await fs.remove(path.join(targetDir, file))
        }
    }

    if (disabledFeatures.length > 0) {
        await cleanupPackageJson(targetDir, disabledFeatures)
    }
}

async function cleanupPackageJson(targetDir: string, disabledFeatures: FeatureKey[]): Promise<void> {
    const packageJsonPath = path.join(targetDir, 'package.json')
    if (!(await fs.pathExists(packageJsonPath))) return

    const packageJson = await fs.readJson(packageJsonPath)

    for (const feature of disabledFeatures) {
        const config = featureConfigs[feature]

        for (const script of config.scripts ?? []) {
            if (packageJson.scripts?.[script]) delete packageJson.scripts[script]
        }

        for (const dep of config.devDependencies ?? []) {
            if (packageJson.devDependencies?.[dep]) delete packageJson.devDependencies[dep]
        }

        for (const field of config.packageJsonFields ?? []) {
            if (field in packageJson) delete packageJson[field]
        }
    }

    if (packageJson.scripts && Object.keys(packageJson.scripts).length === 0) {
        delete packageJson.scripts
    }
    if (packageJson.devDependencies && Object.keys(packageJson.devDependencies).length === 0) {
        delete packageJson.devDependencies
    }

    await fs.writeJson(packageJsonPath, packageJson, { spaces: 2 })
}
