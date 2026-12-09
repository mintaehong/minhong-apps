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
        {section === 'detail' && app.category && <p className="muted">{app.category}</p>}
        {section === 'detail' && app.status === 'coming-soon' && <span className="status"><span />{copy.comingSoon}</span>}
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
    {app.banner && <img className="app-banner" src={app.banner} alt="" />}
    {app.slogan && <p className="app-intro font-bold">{app.slogan}</p>}
    {app.description.split('\n\n').map(paragraph => <p className="app-intro" key={paragraph}>{paragraph}</p>)}
    {app.status !== 'coming-soon' && (app.appStoreUrl || app.googlePlayUrl) && <div className="flex flex-wrap gap-3">
      <StoreButton href={app.appStoreUrl} name="App Store" />
      <StoreButton href={app.googlePlayUrl} name="Google Play" />
    </div>}
    <section className="app-section">
      <h2>{copy.features}</h2>
      <ul className="features grid gap-3 sm:grid-cols-2">
        {app.features.map((feature, index) => <li key={feature}>
          <Check size={19} />
          {app.featureDetails?.[index] ? <div>
            <strong>{feature}</strong>
            <p className="muted mt-1">{app.featureDetails[index]}</p>
          </div> : feature}
        </li>)}
      </ul>
    </section>
    <section className="app-section">
      <h2>{copy.screenshots}</h2>
      {app.status === 'coming-soon' && app.screenshots.length > 0 && <p className="muted mb-4">{copy.preview}</p>}
      {app.screenshots.length ? <div className="gallery grid gap-4 sm:grid-cols-3">
        {app.screenshots.map(image => <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />)}
      </div> : <p className="empty-state">{copy.screenshotsPending}</p>}
    </section>
    {app.developmentStory?.length ? <section className="app-section">
      <h2>{copy.developmentStory}</h2>
      {app.developmentStory.map(paragraph => <p className="app-intro" key={paragraph}>{paragraph}</p>)}
    </section> : null}
  </>
}

function AppSupportPage({ app }: { app: App }) {
  const { copy } = useLocale()
  return <div className="reading">
    {app.support && <section className="app-section">
      {app.support.introduction.split('\n\n').map(paragraph => <p className="mb-3" key={paragraph}>{paragraph}</p>)}
      <h2 className="mt-5">{copy.supportTopics}</h2>
      <ul className="list-disc ps-5">{app.support.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
    </section>}
    {app.instructions.length > 0 && <section className="app-section"><h2>{copy.howTo}</h2>
      <ol className="steps">{app.instructions.map(step => <li key={step}>{step}</li>)}</ol>
    </section>}
    {app.faq.length > 0 && <section className="app-section"><h2>{copy.faq}</h2>
      {app.faq.map(({ question, answer }) => <details key={question}>
        <summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p>
      </details>)}
    </section>}
    <section className="app-section"><h2>{copy.reports}</h2>
      <p>{app.support?.reporting ?? copy.reportBug}</p>
      <p>{app.support?.closing ?? copy.requestFeature}</p>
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
