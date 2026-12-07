import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { AppArtwork, AppCard } from '../components/AppCard'
import { getApps, appPath } from '../data/apps'
import { studioCopy } from '../data/studio'
import { useLocale } from '../locale'

export function HomePage() {
  const { locale, copy, path } = useLocale()
  const apps = getApps(locale)
  const featured = apps[0]
  return <main id="content">
    <section className="wrap home-hero">
      <div className="hero-copy">
        <h1>{copy.heroFirst}<br /><em>{copy.heroSecond}</em></h1>
        <p>{studioCopy(locale).description}<br />{copy.heroDetail}</p>
        <a href="#apps" className="button primary">{copy.browse} <ArrowDown size={17} /></a>
      </div>
      {featured && <Link className="featured" to={path(appPath(featured.id))} style={{ '--app-color': featured.color } as React.CSSProperties}>
        <AppArtwork app={featured} />
        <span className="featured-caption">{featured.name}</span>
        <span className="featured-arrow"><ArrowUpRight size={19} /></span>
      </Link>}
    </section>
    <section className="collection" id="apps">
      <div className="wrap">
        <h2>{copy.collection}</h2>
        <div className="app-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map(app => <AppCard key={app.id} app={app} />)}
        </div>
      </div>
    </section>
  </main>
}
