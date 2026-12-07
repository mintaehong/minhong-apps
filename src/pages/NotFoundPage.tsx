import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { useLocale } from '../locale'

export function NotFoundPage() {
  const { copy, path } = useLocale()
  return <main id="content" className="wrap not-found">
    <h1>{copy.notFound}</h1>
    <p>{copy.notFoundDescription}</p>
    <Link className="button primary" to={path('/')}><ArrowLeft size={17} /> {copy.backHome}</Link>
  </main>
}
