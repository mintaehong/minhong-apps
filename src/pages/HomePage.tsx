import { AppCard } from '../components/AppCard'
import { getApps } from '../data/apps'
import { studioCopy } from '../data/studio'
import { useLocale } from '../locale'

export function HomePage() {
  const { locale, copy } = useLocale()
  const apps = getApps(locale)
  const groups = [
    { id: 'lifestyle', title: copy.lifestyle },
    { id: 'games', title: copy.games },
  ] as const
  return <main id="content">
    <section className="wrap home-hero">
      <div className="hero-copy">
        <h1>{copy.heroFirst}<br /><em>{copy.heroSecond}</em></h1>
        <p>{studioCopy(locale).description}</p>
      </div>
    </section>
    <section className="collection" id="apps">
      <div className="wrap">
        <h2>{copy.collection}</h2>
        {groups.map(({ id, title }) => {
          const entries = apps.filter(app => (app.group ?? 'lifestyle') === id)
          return entries.length > 0 && <section key={id} className="app-group" aria-labelledby={`apps-${id}`}>
            <h3 id={`apps-${id}`}>{title}</h3>
            <div className="app-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {entries.map(app => <AppCard key={app.id} app={app} />)}
            </div>
          </section>
        })}
      </div>
    </section>
  </main>
}
