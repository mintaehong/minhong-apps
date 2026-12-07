import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'
export { getMetadata, publicPaths } from './metadata'

export function render(path: string) {
  return renderToString(<StaticRouter location={path}><App /></StaticRouter>)
}
