import { ArrowUpRight } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { studio, studioCopy } from '../data/studio'
import { localizedPath, useLocale } from '../locale'
import { getMetadata } from '../metadata'

export function Layout({ children }: { children: React.ReactNode }) {
  const { locale, copy, path } = useLocale()
  const { pathname } = useLocation()
  const { name } = studioCopy(locale)
  const home = path('/')
  const other = locale === 'en' ? 'ko' : 'en'
  const languageLink = getMetadata(pathname).alternates?.[other] ?? localizedPath(other, '/')
  return <>
    <a className="skip" href="#content">{copy.skip}</a>
    <header className="site-header">
      <div className="wrap header-row">
        <Link to={home} className="brand"><img src={studio.logo} width="34" height="34" alt="" />{name}</Link>
        <nav aria-label={copy.menu} className="nav">
          <Link to={home + '#apps'}>{copy.apps}</Link>
          <a href="#contact">{copy.contact} <ArrowUpRight size={14} /></a>
          <Link to={languageLink} lang={other} hrefLang={other}>{other === 'en' ? 'English' : '한국어'}</Link>
        </nav>
      </div>
    </header>
    {children}
    <footer id="contact" className="site-footer">
      <div className="wrap footer-row">
        <Link to={home} className="brand"><img src={studio.logo} width="32" height="32" alt="" />{name}</Link>
        <Contact email={studio.email} />
      </div>
    </footer>
  </>
}

export function Contact({ email }: { email?: string }) {
  const { copy } = useLocale()
  const address = email || studio.email
  return address
    ? <a className="text-link" href={`mailto:${address}`}>{address} <ArrowUpRight size={15} /></a>
    : <span className="muted">{copy.contactPending}</span>
}
