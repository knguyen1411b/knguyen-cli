import type { FeatureKey } from '../types/scaffold.js'

export const featureConfigs: Record<
    FeatureKey,
    {
        label: string
        files: string[]
        scripts?: string[]
        devDependencies?: string[]
        packageJsonFields?: string[]
    }
> = {
    prettier: {
        label: 'prettier',
        files: ['.prettierrc', '.prettierignore'],
        scripts: ['format'],
        devDependencies: [
            'prettier',
            '@trivago/prettier-plugin-sort-imports',
            'prettier-plugin-tailwindcss',
            'eslint-config-prettier',
            'eslint-plugin-prettier'
        ]
    },
    husky: {
        label: 'husky + lint-staged',
        files: ['.husky'],
        scripts: ['prepare'],
        devDependencies: ['husky', 'lint-staged'],
        packageJsonFields: ['lint-staged']
    },
    docker: {
        label: 'docker',
        files: ['Dockerfile', 'docker-compose.yml', '.dockerignore']
    },
    githubActions: {
        label: 'github-actions',
        files: ['.github']
    }
}

export const featureKeys = Object.keys(featureConfigs) as FeatureKey[]
