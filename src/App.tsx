import { useEffect } from 'react'
import { Route, Routes, useLocation, useParams } from 'react-router'
import { Layout } from './components/Layout'
import { getApps } from './data/apps'
import { AppPage } from './pages/AppPages'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { getMetadata } from './metadata'
import { locales, localizedPath, useLocale } from './locale'

function RouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const meta = getMetadata(pathname)
    document.title = meta.title
    document.documentElement.lang = meta.locale
    const siteOrigin = document.querySelector<HTMLMetaElement>('meta[name="site-origin"]')?.content
    const origin = siteOrigin || window.location.origin
    for (const [attribute, name, value] of [
      ['name', 'description', meta.description],
      ['name', 'keywords', meta.keywords],
      ['name', 'robots', meta.robots],
      ['property', 'og:title', meta.title],
      ['property', 'og:description', meta.description],
      ['property', 'og:type', 'website'],
      ['property', 'og:locale', meta.ogLocale],
      ['property', 'og:image', meta.image ? new URL(meta.image, origin).href : undefined],
      ['property', 'og:url', meta.path ? new URL(meta.path, origin).href : undefined],
    ] as const) {
      const existing = document.head.querySelector(`meta[${attribute}="${name}"]`)
      if (!value) {
        existing?.remove()
        continue
      }
      const tag = existing ?? document.createElement('meta')
      tag.setAttribute(attribute, name)
      tag.setAttribute('content', value)
      if (!existing) document.head.append(tag)
    }
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (meta.path && siteOrigin) {
      const link = canonical ?? document.createElement('link')
      link.rel = 'canonical'
      link.href = new URL(meta.path, siteOrigin).href
      if (!canonical) document.head.append(link)
    } else {
      canonical?.remove()
    }
    for (const locale of locales) {
      const existing = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${locale}"]`)
      const alternate = meta.alternates?.[locale]
      if (alternate && siteOrigin) {
        const link = existing ?? document.createElement('link')
        link.rel = 'alternate'
        link.hreflang = locale
        link.href = new URL(alternate, siteOrigin).href
        if (!existing) document.head.append(link)
      } else {
        existing?.remove()
      }
    }
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function AppRoute({ section }: { section: 'detail' | 'support' | 'privacy' }) {
  const { appId } = useParams()
  const { locale } = useLocale()
  const app = getApps(locale).find(entry => entry.id === appId)
  return app ? <AppPage app={app} section={section} /> : <NotFoundPage />
}

export function App() {
  return <Layout>
    <RouteEffects />
    <Routes>
      {locales.map(locale => <Route key={locale} caseSensitive path={localizedPath(locale, '/')}>
        <Route index element={<HomePage />} />
        <Route caseSensitive path="apps/:appId" element={<AppRoute section="detail" />} />
        <Route caseSensitive path="apps/:appId/support" element={<AppRoute section="support" />} />
        <Route caseSensitive path="apps/:appId/privacy" element={<AppRoute section="privacy" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>)}
    </Routes>
  </Layout>
}
