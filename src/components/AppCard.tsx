import { ArrowUpRight, Box, Folder, Search } from 'lucide-react'
import { Link } from 'react-router'
import type { AppConfig } from '../types/app'
import { appPath } from '../data/apps'
import { useLocale } from '../locale'

export function AppArtwork({ app }: { app: AppConfig }) {
  if (app.banner) return <div className="artwork" aria-hidden="true">
    <img className="artwork-banner" src={app.banner} alt="" />
  </div>

  return <div className="artwork" aria-hidden="true">
    <span className="orbit orbit-one" /><span className="orbit orbit-two" /><span className="orbit orbit-three" />
    <span className="art-chip art-folder"><Folder size={25} /></span>
    <span className="art-chip art-search"><Search size={24} /></span>
    <span className="art-chip art-box"><Box size={18} /></span>
    <img className="hero-icon" src={app.icon} width="190" height="190" alt="" />
  </div>
}

export function AppCard({ app }: { app: AppConfig }) {
  const { copy, path } = useLocale()
  return <Link className="app-card" to={path(appPath(app.id))} style={{ '--app-color': app.color } as React.CSSProperties}>
    <AppArtwork app={app} />
    <div className="card-body">
      <div>
        <span className="status"><span />{app.status === 'coming-soon' ? copy.comingSoon : app.status === 'released' ? copy.released : copy.inDevelopment}</span>
        <h3>{app.name}</h3>
        <p>{app.shortDescription}</p>
      </div>
      <span className="card-arrow"><ArrowUpRight size={22} /></span>
    </div>
  </Link>
}
