import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { AppArtwork, AppCard } from '../components/AppCard'
import { apps, appPath } from '../data/apps'
import { studio } from '../data/studio'

export function HomePage() {
  const featured = apps[0]
  return <main id="content">
    <section className="wrap home-hero">
      <div className="hero-copy">
        <h1>일상을 가볍게,<br /><em>작은 앱 하나로.</em></h1>
        <p>{studio.description}<br />생활에 자연스럽게 스며드는 도구를 소개합니다.</p>
        <a href="#apps" className="button primary">앱 살펴보기 <ArrowDown size={17} /></a>
      </div>
      {featured && <Link className="featured" to={appPath(featured.id)} style={{ '--app-color': featured.color } as React.CSSProperties}>
        <AppArtwork app={featured} />
        <span className="featured-caption">{featured.name}</span>
        <span className="featured-arrow"><ArrowUpRight size={19} /></span>
      </Link>}
    </section>
    <section className="collection" id="apps">
      <div className="wrap">
        <h2>만든 앱</h2>
        <div className="app-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map(app => <AppCard key={app.id} app={app} />)}
        </div>
      </div>
    </section>
  </main>
}
