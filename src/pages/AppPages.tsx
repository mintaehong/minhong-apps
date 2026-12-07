import { ArrowLeft, Check, ChevronDown } from 'lucide-react'
import { Link } from 'react-router'
import Markdown from 'react-markdown'
import { AppLinks, StoreButton } from '../components/AppLinks'
import { Contact } from '../components/Layout'
import type { AppEntry as App } from '../data/apps'
import { studio } from '../data/studio'
import { useLocale } from '../locale'

type Section = 'detail' | 'support' | 'privacy'

export function AppPage({ app, section }: { app: App; section: Section }) {
  const { locale, copy, path } = useLocale()
  return <main id="content" className="wrap app-page" style={{ '--app-color': app.color } as React.CSSProperties}>
    <Link className="back" to={path('/') + '#apps'}><ArrowLeft size={17} /> {copy.apps}</Link>
    <div className="app-heading">
      <img src={app.icon} width="92" height="92" alt="" />
      <div>
        <p className="muted" lang={section === 'support' ? locale : locale === 'en' ? 'ko' : 'en'}>{section === 'support' ? app.name : app.englishName}</p>
        <h1>{section === 'detail' ? app.name : section === 'support' ? copy.support : locale === 'en' ? copy.privacy + ' — ' + app.name : app.name + ' ' + copy.privacy}</h1>
      </div>
    </div>
    <AppLinks app={app} section={section} />
    {section === 'detail' && <AppDetailPage app={app} />}
    {section === 'support' && <AppSupportPage app={app} />}
    {section === 'privacy' && <AppPrivacyPage app={app} />}
  </main>
}

function AppDetailPage({ app }: { app: App }) {
  const { copy } = useLocale()
  return <>
    <p className="app-intro">{app.description}</p>
    {(app.appStoreUrl || app.googlePlayUrl) && <div className="flex flex-wrap gap-3">
      <StoreButton href={app.appStoreUrl} name="App Store" />
      <StoreButton href={app.googlePlayUrl} name="Google Play" />
    </div>}
    <section className="app-section">
      <h2>{copy.features}</h2>
      <ul className="features grid gap-3 sm:grid-cols-2">
        {app.features.map(feature => <li key={feature}><Check size={19} />{feature}</li>)}
      </ul>
    </section>
    <section className="app-section">
      <h2>{copy.screenshots}</h2>
      {app.screenshots.length ? <div className="gallery grid gap-4 sm:grid-cols-3">
        {app.screenshots.map(image => <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />)}
      </div> : <p className="empty-state">{copy.screenshotsPending}</p>}
    </section>
  </>
}

function AppSupportPage({ app }: { app: App }) {
  const { copy } = useLocale()
  return <div className="reading">
    <section className="app-section"><h2>{copy.howTo}</h2>
      <ol className="steps">{app.instructions.map(step => <li key={step}>{step}</li>)}</ol>
    </section>
    <section className="app-section"><h2>{copy.faq}</h2>
      {app.faq.map(({ question, answer }) => <details key={question}>
        <summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p>
      </details>)}
    </section>
    <section className="app-section"><h2>{copy.reports}</h2>
      <p>{copy.reportBug}</p>
      <p>{copy.requestFeature}</p>
      <Contact email={app.email} />
    </section>
  </div>
}

function AppPrivacyPage({ app }: { app: App }) {
  const { copy } = useLocale()
  const email = app.email || studio.email
  const contactToken = '{{contactEmail}}'
  const hasInlineContact = app.privacy.includes(contactToken)
  const privacy = app.privacy.replaceAll(contactToken, () => email ? `[${email}](mailto:${email})` : copy.contactPending)
  return <article className="reading markdown">
    <Markdown>{privacy}</Markdown>
    {!hasInlineContact && <>
      <h2>{copy.developerContact}</h2>
      <Contact email={app.email} />
    </>}
  </article>
}
