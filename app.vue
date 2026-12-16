<template>
  <div class="flex min-h-screen flex-col bg-canvas text-ink transition-colors duration-200 dark:bg-canvas-dark dark:text-ink-dark" :dir="dir">
    <a href="#main" class="skip-link">{{ t('accessibility.skipToContent') }}</a>
    <Header />
    <main id="main" tabindex="-1" class="flex-1 focus:outline-none">
      <NuxtPage />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const dir = computed(() => (locale.value === 'ar' ? 'rtl' : 'ltr'))

const localeHead = useLocaleHead({ lang: true, dir: true, seo: true })
useHead({
  htmlAttrs: computed(() => localeHead.value.htmlAttrs),
  link: computed(() => localeHead.value.link),
  meta: computed(() => localeHead.value.meta),
})
</script>
