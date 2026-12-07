import { apps, appPath } from './data/apps'
import { studio } from './data/studio'

const pages = apps.flatMap(app => {
  const path = appPath(app.id)
  return [
    { path, title: app.name, description: app.shortDescription, image: app.icon },
    { path: path + '/support', title: app.name + ' 사용자 지원', description: app.name + ' 사용 방법, 자주 묻는 질문 및 문의 안내입니다.', image: app.icon },
    { path: path + '/privacy', title: app.name + ' 개인정보 처리방침', description: app.name + '의 개인정보 처리방침입니다.', image: app.icon },
  ]
})
export const publicPaths = ['/', ...pages.map(page => page.path)]

export function getMetadata(pathname: string): { path?: string; title: string; description: string; image?: string; robots?: string } {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return { path, title: studio.name, description: studio.description, image: apps[0]?.icon }
  const page = pages.find(entry => entry.path === path)
  if (page) return { ...page, title: page.title + ' | ' + studio.name }
  return { title: '페이지를 찾을 수 없어요 | ' + studio.name, description: '요청한 페이지를 찾을 수 없습니다.', robots: 'noindex' }
}
