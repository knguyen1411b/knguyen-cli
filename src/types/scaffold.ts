export type TemplateName = 'nextjs' | 'nestjs'

export type FeatureKey = 'prettier' | 'husky' | 'docker' | 'githubActions'

export type ScaffoldOptions = Record<FeatureKey, boolean>
