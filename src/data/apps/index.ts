import type { Locale } from '../../locale'
import type { AppConfig, AppTranslation } from '../../types/app'
import { studio } from '../studio'

const configs = import.meta.glob<AppConfig>('./*/config.ts', { eager: true, import: 'default' })
const policies = import.meta.glob<string>('./*/privacy.md', { eager: true, query: '?raw', import: 'default' })
const translations = import.meta.glob<AppTranslation>('./*/english.ts', { eager: true, import: 'default' })
const englishPolicies = import.meta.glob<string>('./*/privacy.en.md', { eager: true, query: '?raw', import: 'default' })

const apps = Object.entries(configs).map(([path, config]) => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(config.id) || path !== `./${config.id}/config.ts`) {
    throw new Error(`앱 ID와 폴더 이름을 확인하세요: ${path}`)
  }
  const privacy = policies[`./${config.id}/privacy.md`]
  if (!privacy?.trim()) throw new Error(`개인정보 처리방침이 누락되었습니다: ${config.id}`)
  return { ...config, privacy }
}).sort((a, b) => Number(b.id === studio.featuredAppId) - Number(a.id === studio.featuredAppId))

const englishApps = apps.flatMap(app => {
  const translation = translations[`./${app.id}/english.ts`]
  const privacy = englishPolicies[`./${app.id}/privacy.en.md`]
  if (!translation && !privacy) return []
  if (!translation || !privacy?.trim()) throw new Error(`Incomplete English content for ${app.id}`)
  return [{ ...app, ...translation, name: app.englishName, englishName: app.name, privacy }]
})

export type AppEntry = (typeof apps)[number]
export const getApps = (locale: Locale) => locale === 'en' ? englishApps : apps
export const appPath = (id: string) => `/apps/${id}`
