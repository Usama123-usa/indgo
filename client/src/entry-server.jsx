import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'

async function streamToString(stream) {
  const reader = stream.getReader()
  const decoder = new TextDecoder()
  let out = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    out += decoder.decode(value, { stream: true })
  }
  return out + decoder.decode()
}

// Renders one URL to { html, head } so scripts/prerender.mjs can write static pages.
export async function render(url) {
  const helmetContext = {}
  const { prelude } = await prerender(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
    // Never outline large Suspense boundaries: crawlers must get the final markup inline, not a fallback plus a $RC swap script.
    { progressiveChunkSize: Infinity },
  )
  const html = await streamToString(prelude)
  const h = helmetContext.helmet
  const head = h
    ? [h.title, h.meta, h.link, h.script].map((x) => x.toString()).join('\n    ')
    : ''
  return { html, head }
}

export { CITIES } from './seo/cities.js'
