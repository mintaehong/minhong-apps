export interface AppConfig {
  id: string
  name: string
  englishName: string
  icon: string
  color: string
  shortDescription: string
  description: string
  features: string[]
  screenshots: { src: string; alt: string }[]
  appStoreUrl?: string
  googlePlayUrl?: string
  email?: string
  status: 'in-development' | 'released'
  instructions: string[]
  faq: { question: string; answer: string }[]
}

export type AppTranslation = Pick<AppConfig, 'shortDescription' | 'description' | 'features' | 'instructions' | 'faq' | 'screenshots'>
