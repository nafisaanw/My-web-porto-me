import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const raw = env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || ''
  const origin = raw ? new URL(raw.startsWith('https://') || raw.startsWith('http://') ? raw : `https://${raw}`).origin : ''
  return { plugins: [react(), { name: 'bloom-social-metadata', transformIndexHtml(html) {
    if (!origin) return html
    return html.replaceAll('content="/social-preview.jpg"', `content="${origin}/social-preview.jpg"`).replace('</head>', `<link rel="canonical" href="${origin}/"><meta property="og:url" content="${origin}/"></head>`)
  }}] }
})
