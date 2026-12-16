// https://nuxt.com/docs/api/configuration/nuxt-config
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: false },
  srcDir: '.',
  css: ['~/assets/css/main.css', '@fortawesome/fontawesome-svg-core/styles.css'],
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
    },
  },
  site: { url: 'https://sy.sa', name: 'Salem AlSaiari' },
  app: {
    buildAssetsDir: 'assets',
    head: {
      script: [{ key: 'theme-init', innerHTML: themeInitScript, tagPosition: 'head' }],
      meta: [{ name: 'theme-color', content: '#0a6a52' }],
    },
  },
  ssr: true,
  modules: ['@nuxtjs/i18n', ['@nuxtjs/google-fonts', {
    families: {
      Rubik: [400, 500, 600, 700],
    },
    display: 'swap',
  }], '@nuxtjs/sitemap'],
  i18n: {
    bundle: {
      optimizeTranslationDirective: false,
    },
    locales: [
      { code: 'en', language: 'en-US', dir: 'ltr', file: 'en.json', name: 'English' },
      { code: 'ar', language: 'ar-SA', dir: 'rtl', file: 'ar.json', name: 'العربية' },
    ],
    lazy: true,
    defaultLocale: 'en',
    baseUrl: 'https://sy.sa',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/ar', '/repos', '/ar/repos', '/services', '/ar/services'],
    },
  },
})
