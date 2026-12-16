import build from '@hono/vite-build/cloudflare-pages'
import devServer from '@hono/vite-dev-server'
import adapter from '@hono/vite-dev-server/cloudflare'
import { defineConfig } from 'vite'

// Release marker (MKT-10): the commit and build time are baked into the
// Worker and served at /version.json, so a deploy can be verified by
// checking that production reports the exact SHA that was merged.
// BUILD_SHA is set explicitly by CI: GitHub ignores attempts to override GITHUB_SHA.
const BUILD_SHA = process.env.BUILD_SHA || process.env.GITHUB_SHA || process.env.CF_PAGES_COMMIT_SHA || 'local'
const BUILD_TIME = new Date().toISOString()

export default defineConfig({
  define: {
    __BUILD_SHA__: JSON.stringify(BUILD_SHA),
    __BUILD_TIME__: JSON.stringify(BUILD_TIME),
  },
  plugins: [
    build(),
    devServer({
      adapter,
      entry: 'src/index.tsx'
    })
  ]
})
