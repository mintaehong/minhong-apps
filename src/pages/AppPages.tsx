import { ArrowLeft, Check, ChevronDown } from 'lucide-react'
import { Link } from 'react-router'
import Markdown from 'react-markdown'
import { AppLinks, StoreButton } from '../components/AppLinks'
import { Contact } from '../components/Layout'
import { apps } from '../data/apps'
import { studio } from '../data/studio'

type App = (typeof apps)[number]
type Section = 'detail' | 'support' | 'privacy'

export function AppPage({ app, section }: { app: App; section: Section }) {
  return <main id="content" className="wrap app-page" style={{ '--app-color': app.color } as React.CSSProperties}>
    <Link className="back" to="/#apps"><ArrowLeft size={17} /> 앱 모아보기</Link>
    <div className="app-heading">
      <img src={app.icon} width="92" height="92" alt="" />
      <div>
        <p className="muted">{section === 'support' ? app.name : app.englishName}</p>
        <h1>{section === 'detail' ? app.name : section === 'support' ? '사용자 지원' : app.name + ' 개인정보 처리방침'}</h1>
      </div>
    </div>
    <AppLinks app={app} section={section} />
    {section === 'detail' && <AppDetailPage app={app} />}
    {section === 'support' && <AppSupportPage app={app} />}
    {section === 'privacy' && <AppPrivacyPage app={app} />}
  </main>
}

function AppDetailPage({ app }: { app: App }) {
  return <>
    <p className="app-intro">{app.description}</p>
    {(app.appStoreUrl || app.googlePlayUrl) && <div className="flex flex-wrap gap-3">
      <StoreButton href={app.appStoreUrl} name="App Store" />
      <StoreButton href={app.googlePlayUrl} name="Google Play" />
    </div>}
    <section className="app-section">
      <h2>주요 기능</h2>
      <ul className="features grid gap-3 sm:grid-cols-2">
        {app.features.map(feature => <li key={feature}><Check size={19} />{feature}</li>)}
      </ul>
    </section>
    <section className="app-section">
      <h2>앱 스크린샷</h2>
      {app.screenshots.length ? <div className="gallery grid gap-4 sm:grid-cols-3">
        {app.screenshots.map(image => <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />)}
      </div> : <p className="empty-state">스크린샷 등록 예정</p>}
    </section>
  </>
}

function AppSupportPage({ app }: { app: App }) {
  return <div className="reading">
    <section className="app-section"><h2>앱 사용 방법</h2>
      <ol className="steps">{app.instructions.map(step => <li key={step}>{step}</li>)}</ol>
    </section>
    <section className="app-section"><h2>자주 묻는 질문</h2>
      {app.faq.map(({ question, answer }) => <details key={question}>
        <summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p>
      </details>)}
    </section>
    <section className="app-section"><h2>오류 문의 및 기능 제안</h2>
      <p>오류를 제보할 때는 기기 모델, 운영체제와 앱 버전, 문제가 발생한 순서를 알려 주세요.</p>
      <p>기능을 제안할 때는 어떤 상황에서 필요한지와 기대하는 동작을 적어 주세요.</p>
      <Contact email={app.email} />
    </section>
  </div>
}

function AppPrivacyPage({ app }: { app: App }) {
  const email = app.email || studio.email
  const contactToken = '{{contactEmail}}'
  const hasInlineContact = app.privacy.includes(contactToken)
  const privacy = app.privacy.replaceAll(contactToken, () => email ? `[${email}](mailto:${email})` : '문의 이메일 등록 예정')
  return <article className="reading markdown">
    <Markdown>{privacy}</Markdown>
    {!hasInlineContact && <>
      <h2>개발자 연락처</h2>
      <Contact email={app.email} />
    </>}
  </article>
}
