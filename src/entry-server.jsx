// Build-time renderer: turns each route into static HTML for search engines and link previews.
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
import { HeadContext, headToHtml } from './components/Seo.jsx'

export { allRoutes } from './routes.js'

export function render(url) {
  const head = {}
  const html = renderToString(
    <HeadContext.Provider value={head}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HeadContext.Provider>,
  )
  return { html, head: headToHtml(head) }
}
