import { useLocation } from 'react-router'

export const locales = ['ko', 'en'] as const
export type Locale = (typeof locales)[number]

export const localeFor = (path: string): Locale => /^\/en(?:\/|$)/.test(path) ? 'en' : 'ko'
export const localizedPath = (locale: Locale, path: string) => locale === 'ko' ? path : path === '/' ? '/en' : '/en' + path
export const unlocalizedPath = (path: string) => localeFor(path) === 'en' ? path.slice(3) || '/' : path

const copy = {
  ko: {
    skip: '본문으로 이동', menu: '주 메뉴', apps: '앱 모아보기', contact: '문의',
    contactPending: '문의 이메일 등록 예정', heroFirst: '일상을 가볍게,', heroSecond: '작은 앱 하나로.',
    heroDetail: '생활에 자연스럽게 스며드는 도구를 소개합니다.', browse: '앱 살펴보기', collection: '만든 앱',
    released: '출시됨', inDevelopment: '개발 중', detail: '앱 소개', support: '사용자 지원', privacy: '개인정보 처리방침',
    appMenu: '앱 메뉴', download: (name: string) => name + ' 다운로드', features: '주요 기능',
    screenshots: '앱 스크린샷', screenshotsPending: '스크린샷 등록 예정', howTo: '앱 사용 방법',
    comingSoon: '출시 준비 중', preview: '출시 전 미리보기', supportTopics: '문의 유형',
    developmentStory: '개발 이야기',
    faq: '자주 묻는 질문', reports: '오류 문의 및 기능 제안',
    reportBug: '오류를 제보할 때는 기기 모델, 운영체제와 앱 버전, 문제가 발생한 순서를 알려 주세요.',
    requestFeature: '기능을 제안할 때는 어떤 상황에서 필요한지와 기대하는 동작을 적어 주세요.',
    developerContact: '개발자 연락처', notFound: '페이지를 찾을 수 없어요.', notFoundDescription: '주소를 확인하거나 홈에서 등록된 앱을 찾아보세요.',
    backHome: '홈으로 돌아가기', ogLocale: 'ko_KR',
    supportDescription: (name: string) => name + ' 사용 방법, 자주 묻는 질문 및 문의 안내입니다.',
    privacyDescription: (name: string) => name + '의 개인정보 처리방침입니다.',
  },
  en: {
    skip: 'Skip to content', menu: 'Main navigation', apps: 'Browse apps', contact: 'Contact',
    contactPending: 'Contact email coming soon', heroFirst: 'Make everyday life easier,', heroSecond: 'one small app at a time.',
    heroDetail: 'Explore tools that fit naturally into your day.', browse: 'Explore apps', collection: 'Apps',
    released: 'Released', inDevelopment: 'In development', detail: 'Overview', support: 'Support', privacy: 'Privacy Policy',
    appMenu: 'App navigation', download: (name: string) => 'Download on ' + name, features: 'Key features',
    screenshots: 'App screenshots', screenshotsPending: 'Screenshots coming soon', howTo: 'Getting started',
    comingSoon: 'Coming soon', preview: 'Pre-release preview', supportTopics: 'Support topics',
    developmentStory: 'The development story',
    faq: 'Frequently asked questions', reports: 'Report a bug or suggest a feature',
    reportBug: 'When reporting a bug, include your device model, operating system, app version, and the steps that led to the issue.',
    requestFeature: 'When suggesting a feature, describe when you would use it and what you would expect it to do.',
    developerContact: 'Developer contact', notFound: 'Page not found.', notFoundDescription: 'Check the address or return home to browse the apps.',
    backHome: 'Back to home', ogLocale: 'en_US',
    supportDescription: (name: string) => 'Find getting-started instructions, frequently asked questions, and support for ' + name,
    privacyDescription: (name: string) => 'Read the privacy policy for ' + name,
  },
}

export const getCopy = (locale: Locale) => copy[locale]

export function useLocale() {
  const locale = localeFor(useLocation().pathname)
  return { locale, copy: getCopy(locale), path: (route: string) => localizedPath(locale, route) }
}

