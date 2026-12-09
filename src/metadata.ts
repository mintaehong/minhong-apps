import { appPath, getApps } from './data/apps'
import { studioCopy } from './data/studio'
import { getCopy, localeFor, locales, localizedPath, unlocalizedPath, type Locale } from './locale'

interface Page {
  path: string
  title: string
  description: string
  image?: string
  keywords?: string
}

const pages = locales.flatMap(locale => {
  const apps = getApps(locale)
  const studio = studioCopy(locale)
  const copy = getCopy(locale)
  const home: Page = { path: localizedPath(locale, '/'), title: studio.name, description: studio.description, image: apps[0]?.icon }
  return [home, ...apps.flatMap(app => {
    const path = localizedPath(locale, appPath(app.id))
    const title = (section?: string) => [app.name, section].filter(Boolean).join(' ') + ' | ' + studio.name
    return [
      { path, title: title(), description: app.shortDescription, ...app.seo, image: app.banner ?? app.icon },
      { path: path + '/support', title: title(copy.support), description: copy.supportDescription(app.name), image: app.icon },
      { path: path + '/privacy', title: title(copy.privacy), description: copy.privacyDescription(app.name), image: app.icon },
    ]
  })]
})

const pagesByPath = new Map(pages.map(page => [page.path, page]))
export const publicPaths = [...pagesByPath.keys()]

export function getMetadata(pathname: string): Partial<Page> & Pick<Page, 'title' | 'description'> & {
  locale: Locale
  ogLocale: string
  alternates?: Record<Locale, string>
  robots?: string
} {
  const path = pathname.replace(/\/+$/, '') || '/'
  const locale = localeFor(path)
  const copy = getCopy(locale)
  const page = pagesByPath.get(path)
  const language = { locale, ogLocale: copy.ogLocale }
  if (!page) return {
    ...language,
    title: copy.notFound + ' | ' + studioCopy(locale).name,
    description: copy.notFoundDescription,
    robots: 'noindex',
  }
  const ko = unlocalizedPath(path)
  const en = localizedPath('en', ko)
  return { ...language, ...page, alternates: pagesByPath.has(ko) && pagesByPath.has(en) ? { ko, en } : undefined }
}
