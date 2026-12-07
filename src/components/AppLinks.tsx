import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { appPath } from '../data/apps'
import type { AppConfig } from '../types/app'

export function AppLinks({ app, section }: { app: AppConfig; section: 'detail' | 'support' | 'privacy' }) {
  const path = appPath(app.id)
  const links = [
    { id: 'detail', label: '앱 소개', to: path },
    { id: 'support', label: '사용자 지원', to: path + '/support' },
    { id: 'privacy', label: '개인정보 처리방침', to: path + '/privacy' },
  ]
  return <nav aria-label={app.name + ' 페이지'} className="app-links">
    {links.map(link => <Link key={link.id} to={link.to} aria-current={section === link.id ? 'page' : undefined}>{link.label}</Link>)}
  </nav>
}

export function StoreButton({ href, name }: { href?: string; name: string }) {
  return href ? <a className="button primary" href={href}>{name} 다운로드 <ArrowUpRight size={17} /></a> : null
}
