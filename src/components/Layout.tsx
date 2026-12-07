import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { studio } from '../data/studio'

export function Layout({ children }: { children: React.ReactNode }) {
  return <>
    <a className="skip" href="#content">본문으로 이동</a>
    <header className="site-header">
      <div className="wrap header-row">
        <Link to="/" className="brand"><img src={studio.logo} width="34" height="34" alt="" />{studio.name}</Link>
        <nav aria-label="주 메뉴" className="nav">
          <Link to="/#apps">앱 모아보기</Link>
          <a href="#contact">문의 <ArrowUpRight size={14} /></a>
        </nav>
      </div>
    </header>
    {children}
    <footer id="contact" className="site-footer">
      <div className="wrap footer-row">
        <Link to="/" className="brand"><img src={studio.logo} width="32" height="32" alt="" />{studio.name}</Link>
        <Contact email={studio.email} />
      </div>
    </footer>
  </>
}

export function Contact({ email }: { email?: string }) {
  const address = email || studio.email
  return address
    ? <a className="text-link" href={`mailto:${address}`}>{address} <ArrowUpRight size={15} /></a>
    : <span className="muted">문의 이메일 등록 예정</span>
}
