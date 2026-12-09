export interface AppConfig {
  id: string
  name: string
  englishName: string
  icon: string
  banner?: string
  category?: string
  group?: 'lifestyle' | 'games'
  slogan?: string
  developmentStory?: string[]
  featureDetails?: string[]
  seo?: { title: string; description: string; keywords: string }
  support?: { introduction: string; topics: string[]; reporting?: string; closing?: string }
  color: string
  shortDescription: string
  description: string
  features: string[]
  screenshots: { src: string; alt: string }[]
  appStoreUrl?: string
  googlePlayUrl?: string
  email?: string
  status: 'in-development' | 'coming-soon' | 'released'
  instructions: string[]
  faq: { question: string; answer: string }[]
}

export type AppTranslation = Pick<AppConfig, 'shortDescription' | 'description' | 'features' | 'instructions' | 'faq' | 'screenshots' | 'banner' | 'category' | 'seo' | 'support' | 'slogan' | 'developmentStory' | 'featureDetails'>
