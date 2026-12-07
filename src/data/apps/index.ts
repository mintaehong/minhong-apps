import type { AppConfig } from '../../types/app'

const configs = import.meta.glob<AppConfig>('./*/config.ts', { eager: true, import: 'default' })
const policies = import.meta.glob<string>('./*/privacy.md', { eager: true, query: '?raw', import: 'default' })

export const apps = Object.entries(configs).map(([path, config]) => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(config.id) || path !== `./${config.id}/config.ts`) {
    throw new Error(`앱 ID와 폴더 이름을 확인하세요: ${path}`)
  }
  const privacy = policies[`./${config.id}/privacy.md`]
  if (!privacy?.trim()) throw new Error(`개인정보 처리방침이 누락되었습니다: ${config.id}`)
  return { ...config, privacy }
})

export const appPath = (id: string) => `/apps/${id}`
