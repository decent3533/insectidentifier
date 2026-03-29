import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { homePage } from './pages/home'
import { insectPage, spiderPage, plantPage, flowerPage, bugBitePage } from './pages/tools'
import { blogPage, blogPostPage, BLOG_POSTS } from './pages/blog'
import { aboutPage, contactPage, privacyPage, faqPage, reviewsPage, resourcesPage, apiDocsPage, accuracyPage } from './pages/static-pages'
import { OPENAI_API_KEY } from './lib/layout'

type Bindings = {
  OPENAI_API_KEY?: string
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('/api/*', cors())

// ──────────────────────────────────────────────────────────
// AI IDENTIFY ENDPOINT
// ──────────────────────────────────────────────────────────
app.post('/api/identify', async (c) => {
  // API key from Cloudflare/Netlify environment variable
  const apiKey = c.env?.OPENAI_API_KEY
  if (!apiKey) return c.json({ error: 'OPENAI_API_KEY environment variable not set. Please configure it in your deployment settings.' }, 500)

  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON body.' }, 400) }

  const { tool, imageData, mediaType, location, environment, symptoms } = body
  if (!imageData || !mediaType) return c.json({ error: 'Missing imageData or mediaType.' }, 400)

  const prompt = buildPrompt(tool, location, environment, symptoms)

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        max_tokens: 1200,
        messages: [{
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:${mediaType};base64,${imageData}`, detail: 'high' }
            },
            { type: 'text', text: prompt }
          ]
        }]
      })
    })

    if (!res.ok) {
      const errText = await res.text()
      return c.json({ error: `OpenAI API error: ${res.status} — ${errText}` }, 502)
    }

    const data: any = await res.json()
    const raw = data?.choices?.[0]?.message?.content || ''

    let parsed: any
    try {
      const cleaned = raw.replace(/```json|```/g, '').trim()
      parsed = JSON.parse(cleaned)
    } catch {
      return c.json({ error: 'Failed to parse AI response.', raw }, 502)
    }
    return c.json(parsed)
  } catch (err: any) {
    return c.json({ error: err.message || 'Unknown error.' }, 500)
  }
})

function buildPrompt(tool: string, location = '', environment = '', symptoms = ''): string {
  const ctx = `\nUser context — Location: ${location || 'Not specified'} | Environment: ${environment || 'Not specified'}${symptoms ? ' | Reported symptoms: ' + symptoms : ''}`

  if (tool === 'spider') {
    return `You are an expert arachnologist. Analyze this spider image and respond ONLY with a valid JSON object (no markdown, no backticks):
{"commonName":"","scientificName":"","confidence":85,"dangerLevel":"Harmless","dangerColor":"green","geographicRange":"","size":"","webType":"","diet":"","biteSymptoms":"","firstAid":"","safetyNotes":"","description":"2-3 sentence description."}
dangerColor must be "green", "yellow", or "red". If not a spider, set commonName to "Unknown".${ctx}`
  }

  if (tool === 'plant') {
    return `You are an expert botanist. Analyze this plant image and respond ONLY with a valid JSON object (no markdown, no backticks):
{"commonName":"","scientificName":"","confidence":85,"toxicity":"Non-toxic","toxicityColor":"green","nativeRange":"","sunlight":"","watering":"","climate":"","size":"","toxicityNotes":"","care":"","description":"2-3 sentence description."}
toxicityColor must be "green", "yellow", or "red". If not a plant, set commonName to "Unknown".${ctx}`
  }

  if (tool === 'flower') {
    return `You are an expert botanist specializing in flowering plants. Analyze this flower image and respond ONLY with a valid JSON object (no markdown, no backticks):
{"commonName":"","scientificName":"","confidence":85,"family":"","geographicRange":"","bloomSeason":"","pollinators":"","meaning":"","sunlight":"","toxicityNotes":"","description":"2-3 sentence description."}
If not a flower, set commonName to "Unknown".${ctx}`
  }

  if (tool === 'bugbite') {
    return `You are a medical entomologist specializing in insect bites and stings. Analyze this bug bite image and respond ONLY with a valid JSON object (no markdown, no backticks):
{"likelyCulprit":"","culpritType":"","confidence":75,"severity":"Mild","severityColor":"green","symptoms":"","firstAid":"","treatment":"","recoveryTime":"","seekHelpIf":"","avoid":"","description":"2-3 sentence description."}
severityColor must be "green", "yellow", or "red". Always include a disclaimer that this is not medical advice.${ctx}`
  }

  // default: insect
  return `You are an expert entomologist. Analyze this insect image and respond ONLY with a valid JSON object (no markdown, no backticks):
{"commonName":"","scientificName":"","confidence":85,"dangerLevel":"Harmless","dangerColor":"green","habitat":"","geographicRange":"","size":"","diet":"","lifeCycle":"","safetyNotes":"","description":"2-3 sentence description."}
dangerColor must be "green", "yellow", or "red". If not an insect or arthropod, set commonName to "Unknown".${ctx}`
}

// ──────────────────────────────────────────────────────────
// PAGE ROUTES
// ──────────────────────────────────────────────────────────
app.get('/', (c) => c.html(homePage()))

// Tools
app.get('/insect-identifier', (c) => c.html(insectPage()))
app.get('/spider-identifier', (c) => c.html(spiderPage()))
app.get('/plant-identifier', (c) => c.html(plantPage()))
app.get('/flower-identifier', (c) => c.html(flowerPage()))
app.get('/bug-bite-identifier', (c) => c.html(bugBitePage()))

// Blog
app.get('/blog', (c) => c.html(blogPage()))
app.get('/blog/:slug', (c) => {
  const slug = c.req.param('slug')
  const html = blogPostPage(slug)
  if (!html) return c.html(notFound(), 404)
  return c.html(html)
})

// Static pages
app.get('/about', (c) => c.html(aboutPage()))
app.get('/contact', (c) => c.html(contactPage()))
app.get('/privacy-policy', (c) => c.html(privacyPage()))
app.get('/faq', (c) => c.html(faqPage()))
app.get('/reviews', (c) => c.html(reviewsPage()))
app.get('/resources', (c) => c.html(resourcesPage()))
app.get('/api-docs', (c) => c.html(apiDocsPage()))
app.get('/accuracy-report', (c) => c.html(accuracyPage()))

// Favicon (inline SVG as data URI)
app.get('/favicon.ico', (c) => {
  c.header('Content-Type', 'image/svg+xml')
  return c.body('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><text y="26" font-size="26">🐛</text></svg>')
})

// 404
app.notFound((c) => c.html(notFound(), 404))

function notFound(): string {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>404 — BugLens</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Source+Sans+3:wght@400;600&display=swap" rel="stylesheet"/>
  <style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Source Sans 3',sans-serif;background:#f0faf2;color:#1a2e1e;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:2rem}
  h1{font-family:'Playfair Display',serif;font-size:3rem;color:#2d8a4e;margin-bottom:1rem}p{color:#6b8c74;margin-bottom:2rem}a{background:#2d8a4e;color:#fff;padding:.75rem 2rem;border-radius:14px;text-decoration:none;font-weight:700;display:inline-block}</style></head>
  <body><div><div style="font-size:4rem;margin-bottom:1rem">🔍</div><h1>Page Not Found</h1><p>We couldn't find what you were looking for. Try our identification tools instead.</p><a href="/">← Back to BugLens</a></div></body></html>`
}

export default app
