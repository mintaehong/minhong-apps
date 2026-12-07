import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import { getMetadata } from './metadata'
import './styles.css'

const root = document.getElementById('root')!
const content = <BrowserRouter><App /></BrowserRouter>
if (root.firstElementChild && getMetadata(location.pathname).path) hydrateRoot(root, content)
else createRoot(root).render(content)
