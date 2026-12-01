import tailwindcss from '@tailwindcss/vite'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

export default defineNuxtConfig({
  site: {
    name: 'TUUSE - The Unity of Universe Space Events',
    url: process.env.NUXT_SITE_URL || 'https://tuuse.space',
  },
  sitemap: {
  enabled: true,
  sitemaps: false,
},
  app: {
    head: {
      // title: 'TUUSE',
      titleTemplate: '%s | TUUSE',
      link: [
        {
          rel: 'icon',
          href: '/images/logo.png',
        },
        {
          rel: 'apple-touch-icon',
          href: '/images/logo.png',
        },
      ],
    },
  },
  compatibilityDate: '2026-11-04',

  devtools: {
    enabled: true,
  },

  modules: [
    '@nuxt/content',
    '@nuxtjs/seo',
    '@nuxtjs/i18n'
  ],

 i18n: {
  locales: [
    { code: 'en', name: 'English', file: 'en.json' },
  ],
  langDir: 'locales/',
  defaultLocale: 'en',
  strategy: 'no_prefix',
}
  ,
  css: [
    '~/assets/css/style.css',
  ],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
nitro: {
  preset: 'static',

  prerender: {
    routes: [
      '/',
      '/events',
      '/join',
      '/privacy-policy',
    ],
    crawlLinks: true,
    failOnError: true,
  },
},

hooks: {
  async 'prerender:routes'(ctx) {
    const eventsDir = join(process.cwd(), 'content', 'events')

    let files

    try {
      files = await readdir(eventsDir, { withFileTypes: true })
    } catch (error) {
      console.error('[Prerender] Cannot read events directory:', error)
      return
    }

    for (const file of files) {
      if (!file.isFile() || !file.name.endsWith('.json')) {
        continue
      }

      try {
        const filePath = join(eventsDir, file.name)
        const content = await readFile(filePath, 'utf-8')
        const event = JSON.parse(content)

        if (
          event.status === 'published' &&
          typeof event.slug === 'string' &&
          event.slug.length > 0
        ) {
          const route = `/events/${event.slug}`

          ctx.routes.add(route)

          console.log(`[Prerender] Added: ${route}`)
        }
      } catch (error) {
        console.error(`[Prerender] Error in ${file.name}:`, error)
      }
    }
  },
},
   runtimeConfig: {
    public: {
      apiBase:
        process.env.NUXT_PUBLIC_API_BASE || 'https://api.tuuse.space',

      environment:
        process.env.NUXT_PUBLIC_ENVIRONMENT || 'production',
    },
  },
})