import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

export function NotFoundPage() {
  return <main id="content" className="wrap not-found">
    <h1>페이지를 찾을 수 없어요.</h1>
    <p>주소를 확인하거나 홈에서 등록된 앱을 찾아보세요.</p>
    <Link className="button primary" to="/"><ArrowLeft size={17} /> 홈으로 돌아가기</Link>
  </main>
}
