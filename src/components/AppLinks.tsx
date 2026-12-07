import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { appPath } from '../data/apps'
import type { AppConfig } from '../types/app'
import { useLocale } from '../locale'

export function AppLinks({ app, section }: { app: AppConfig; section: 'detail' | 'support' | 'privacy' }) {
  const { copy, path } = useLocale()
  const base = path(appPath(app.id))
  return <nav aria-label={copy.appMenu} className="app-links">
    {(['detail', 'support', 'privacy'] as const).map(id =>
      <Link key={id} to={id === 'detail' ? base : base + '/' + id} aria-current={section === id ? 'page' : undefined}>{copy[id]}</Link>
    )}
  </nav>
}

export function StoreButton({ href, name }: { href?: string; name: string }) {
  const { copy } = useLocale()
  return href ? <a className="button primary" href={href}>{copy.download(name)} <ArrowUpRight size={17} /></a> : null
}
