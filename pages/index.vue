<template>
  <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
    <section aria-labelledby="hero-heading"
      class="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
      <div class="hero-reveal space-y-6">
        <h1 id="hero-heading"
          class="text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-ink dark:text-ink-dark sm:text-5xl lg:text-6xl">
          {{ personalInfo.name }}
        </h1>
        <p class="text-xl font-medium text-accent dark:text-accent-dark sm:text-2xl">{{ personalInfo.title }}</p>
        <p class="max-w-[62ch] text-base leading-relaxed text-muted dark:text-muted-dark sm:text-lg">
          {{ personalInfo.summary }}
        </p>
        <div class="flex flex-wrap gap-3">
          <a v-if="personalInfo.cvUrl" :href="personalInfo.cvUrl" download class="btn-primary">
            <FontAwesomeIcon icon="fa-solid fa-download" class="h-4 w-4" aria-hidden="true" />
            {{ $t('home.downloadCV') }}
          </a>
          <a :href="`mailto:${personalInfo.email}`" class="btn-secondary">
            <FontAwesomeIcon icon="fa-solid fa-envelope" class="h-4 w-4" aria-hidden="true" />
            {{ $t('home.emailMe') }}
          </a>
        </div>

        <dl class="grid max-w-2xl grid-cols-1 gap-x-8 gap-y-4 border-t border-line pt-6 dark:border-line-dark sm:grid-cols-2">
          <div>
            <dt class="text-xs font-medium text-muted dark:text-muted-dark">
              {{ $t('home.basedIn') }}
            </dt>
            <dd class="mt-1 font-medium">{{ locationLabel }}</dd>
          </div>
          <div v-if="currentRole">
            <dt class="text-xs font-medium text-muted dark:text-muted-dark">
              {{ $t('home.currentRole') }}
            </dt>
            <dd class="mt-1 font-medium">{{ currentRole }}</dd>
          </div>
          <div v-if="primaryCertificate" class="sm:col-span-2">
            <dt class="text-xs font-medium text-muted dark:text-muted-dark">
              {{ $t('home.certified') }}
            </dt>
            <dd class="mt-1 font-medium">{{ primaryCertificate.name }}</dd>
          </div>
        </dl>
      </div>

      <figure class="hero-reveal hero-reveal-late relative mx-auto w-full max-w-sm lg:max-w-none">
        <div
          class="mx-auto aspect-square w-full max-w-[22rem] overflow-hidden rounded-full bg-gradient-to-t from-[#d7ece4] via-[#edf6f2] to-[#f3ead9] dark:from-[#12342b] dark:via-[#152722] dark:to-[#2b261c]">
          <img src="/profile-photo-cutout.png" :alt="personalInfo.name" width="800" height="800"
            class="h-full w-full scale-[1.12] object-cover object-top" />
        </div>
      </figure>
    </section>

    <section aria-labelledby="experience-heading" class="mt-20 sm:mt-28">
      <h2 id="experience-heading" class="text-2xl font-semibold sm:text-3xl">{{ $t('home.experience') }}</h2>
      <div class="mt-8 border-t border-line dark:border-line-dark">
        <article v-for="job in experiences" :key="job.company + job.startDate"
          class="grid gap-4 border-b border-line py-8 dark:border-line-dark sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8">
          <div class="space-y-1.5">
            <p class="text-sm font-medium tabular-nums text-ink dark:text-ink-dark">
              {{ job.startDate }} – {{ job.endDate }}
            </p>
            <p class="text-sm text-muted dark:text-muted-dark">{{ job.company }}</p>
            <div class="flex flex-wrap gap-2">
              <span v-if="isCurrent(job)"
                class="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent dark:bg-accent-soft-dark dark:text-accent-dark">
                <span aria-hidden="true" class="h-1.5 w-1.5 rounded-full bg-current"></span>
                {{ $t('home.current') }}
              </span>
              <span v-if="job.type" class="chip text-xs">{{ job.type }}</span>
            </div>
          </div>
          <div class="min-w-0">
            <h3 class="text-lg font-semibold text-ink dark:text-ink-dark sm:text-xl">{{ job.position }}</h3>
            <ul v-if="job.bullets.length"
              class="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted marker:text-accent dark:text-muted-dark dark:marker:text-accent-dark sm:text-base">
              <li v-for="(resp, respIndex) in job.bullets" :key="respIndex">{{ resp }}</li>
            </ul>
            <details v-if="job.periods.length" class="group mt-3">
              <summary
                class="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md text-sm font-medium text-accent [&::-webkit-details-marker]:hidden dark:text-accent-dark">
                <FontAwesomeIcon icon="fa-solid fa-arrow-right"
                  class="h-3.5 w-3.5 transition-transform group-open:rotate-90 rtl-flip" aria-hidden="true" />
                <span class="group-open:hidden">{{ $t('home.showHistory', { count: job.periods.length }) }}</span>
                <span class="hidden group-open:inline">{{ $t('home.hideHistory') }}</span>
              </summary>
              <div class="mt-4 space-y-5">
                <div v-for="(block, blockIndex) in job.periods" :key="blockIndex">
                  <h4 class="text-sm font-semibold text-ink dark:text-ink-dark">{{ block.period }}</h4>
                  <ul
                    class="mt-2 list-disc space-y-2 ps-5 text-sm leading-relaxed text-muted marker:text-accent dark:text-muted-dark dark:marker:text-accent-dark">
                    <li v-for="(task, taskIndex) in block.tasks" :key="taskIndex">{{ task }}</li>
                  </ul>
                </div>
              </div>
            </details>
          </div>
        </article>
      </div>
    </section>

    <section aria-labelledby="skills-heading" class="mt-20 sm:mt-28">
      <h2 id="skills-heading" class="text-2xl font-semibold sm:text-3xl">{{ $t('home.skills') }}</h2>
      <div class="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        <div v-for="(skillSet, category) in personalInfo.skills" :key="category">
          <h3 class="text-sm font-semibold text-ink dark:text-ink-dark">{{ category }}</h3>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li v-for="skill in skillSet" :key="skill" class="chip">{{ skill }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section aria-labelledby="credentials-heading" class="mt-20 sm:mt-28">
      <h2 id="credentials-heading" class="text-2xl font-semibold sm:text-3xl">{{ $t('home.credentials') }}</h2>
      <div class="mt-8 grid gap-10 border-t border-line pt-8 dark:border-line-dark md:grid-cols-2 md:gap-16">
        <div>
          <h3 class="text-lg font-semibold text-ink dark:text-ink-dark">{{ $t('home.education') }}</h3>
          <div class="mt-4 space-y-6">
            <article v-for="(education, index) in personalInfo.educations" :key="`${education.institution}-${index}`">
              <h4 class="font-semibold text-ink dark:text-ink-dark">
                {{ education.degree }} {{ $t('home.in') }} {{ education.field }}
              </h4>
              <p class="mt-1 text-sm text-muted dark:text-muted-dark">
                {{ education.institution }} · <span class="tabular-nums">{{ education.startYear }}–{{ education.endYear
                  }}</span>
              </p>
            </article>
          </div>
        </div>

        <div v-if="personalInfo.certificates?.length">
          <h3 class="text-lg font-semibold text-ink dark:text-ink-dark">{{ $t('home.certificates') }}</h3>
          <div class="mt-4 space-y-6">
            <article v-for="(certificate, index) in personalInfo.certificates" :key="certificate.name + index"
              class="flex flex-col gap-4 sm:flex-row">
              <img v-if="certificate.badgeImageUrl" :src="certificate.badgeImageUrl" :alt="certificate.name"
                width="128" height="128" loading="lazy" class="h-24 w-24 flex-none object-contain" />
              <div class="min-w-0">
                <h4 class="font-semibold text-ink dark:text-ink-dark">{{ certificate.name }}</h4>
                <dl class="mt-2 grid gap-1 text-sm text-muted dark:text-muted-dark">
                  <div class="flex flex-wrap gap-x-2">
                    <dt>{{ $t('home.issuedBy') }}:</dt>
                    <dd class="text-ink dark:text-ink-dark">{{ certificate.issuer }}</dd>
                  </div>
                  <div class="flex flex-wrap gap-x-2">
                    <dt>{{ $t('home.issueDate') }}:</dt>
                    <dd class="tabular-nums">{{ certificate.issueDate }}</dd>
                  </div>
                  <div v-if="certificate.certificateId" class="flex flex-wrap gap-x-2">
                    <dt>{{ $t('home.certificateId') }}:</dt>
                    <dd class="font-mono text-xs sm:text-sm">{{ certificate.certificateId }}</dd>
                  </div>
                </dl>
                <a v-if="certificate.url" :href="certificate.url" target="_blank" rel="noopener noreferrer"
                  class="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent underline underline-offset-4 hover:no-underline dark:text-accent-dark">
                  {{ $t('home.viewCertificate') }}
                  <FontAwesomeIcon icon="fa-solid fa-arrow-up-right-from-square" class="h-3 w-3" aria-hidden="true" />
                  <span class="sr-only">({{ $t('accessibility.opensInNewTab') }})</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section aria-labelledby="explore-heading" class="mt-20 sm:mt-28">
      <h2 id="explore-heading" class="text-2xl font-semibold sm:text-3xl">{{ $t('home.explore') }}</h2>
      <div class="mt-8 grid gap-4 md:grid-cols-2">
        <NuxtLink :to="localePath('/repos')"
          class="surface-card group flex flex-col gap-3 p-6 transition-colors hover:border-accent dark:hover:border-accent-dark">
          <h3 class="text-lg font-semibold text-ink dark:text-ink-dark">{{ $t('home.reposCardTitle') }}</h3>
          <p class="text-sm leading-relaxed text-muted dark:text-muted-dark">{{ $t('home.reposCardDescription') }}</p>
          <span
            class="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-accent dark:text-accent-dark">
            {{ $t('home.reposCardAction') }}
            <FontAwesomeIcon icon="fa-solid fa-arrow-right" class="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
          </span>
        </NuxtLink>
        <NuxtLink :to="localePath('/services')"
          class="surface-card group flex flex-col gap-3 p-6 transition-colors hover:border-accent dark:hover:border-accent-dark">
          <h3 class="text-lg font-semibold text-ink dark:text-ink-dark">{{ $t('home.servicesCardTitle') }}</h3>
          <p class="text-sm leading-relaxed text-muted dark:text-muted-dark">{{ $t('home.servicesCardDescription') }}</p>
          <span
            class="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-accent dark:text-accent-dark">
            {{ $t('home.servicesCardAction') }}
            <FontAwesomeIcon icon="fa-solid fa-arrow-right" class="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
          </span>
        </NuxtLink>
      </div>
    </section>

    <section aria-labelledby="contact-heading" class="mt-20 sm:mt-28">
      <div
        class="rounded-2xl border border-transparent bg-panel px-6 py-10 text-panel-ink dark:border-line-dark sm:px-10 sm:py-12">
        <h2 id="contact-heading" class="text-2xl font-semibold sm:text-3xl">{{ $t('home.contact') }}</h2>
        <p class="mt-4 max-w-[60ch] text-panel-muted">{{ $t('home.contactLead') }}</p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a :href="`mailto:${personalInfo.email}`"
            class="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-panel-ink px-5 py-2.5 text-sm font-semibold text-panel transition-colors hover:bg-white">
            <FontAwesomeIcon icon="fa-solid fa-envelope" class="h-4 w-4" aria-hidden="true" />
            {{ personalInfo.email }}
          </a>
          <button type="button" @click="copyEmail"
            class="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-panel-muted/50 px-5 py-2.5 text-sm font-semibold text-panel-ink transition-colors hover:border-panel-accent hover:text-panel-accent">
            <FontAwesomeIcon :icon="copied ? 'fa-solid fa-check' : 'fa-solid fa-copy'" class="h-4 w-4"
              aria-hidden="true" />
            {{ copied ? $t('home.emailCopied') : $t('home.copyEmail') }}
          </button>
          <a v-if="personalInfo.cvUrl" :href="personalInfo.cvUrl" download
            class="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-panel-muted/50 px-5 py-2.5 text-sm font-semibold text-panel-ink transition-colors hover:border-panel-accent hover:text-panel-accent">
            <FontAwesomeIcon icon="fa-solid fa-download" class="h-4 w-4" aria-hidden="true" />
            {{ $t('home.downloadCV') }}
          </a>
          <span class="sr-only" aria-live="polite">{{ copied ? $t('home.emailCopied') : '' }}</span>
        </div>

        <div class="mt-8 grid gap-6 border-t border-panel-muted/20 pt-8 sm:grid-cols-2">
          <div>
            <h3 class="text-sm font-semibold text-panel-muted">{{ $t('home.location') }}</h3>
            <p class="mt-1">{{ locationLabel }}</p>
          </div>
          <div>
            <h3 class="text-sm font-semibold text-panel-muted">{{ $t('home.findMeOnline') }}</h3>
            <ul class="mt-3 flex flex-wrap gap-2">
              <li v-for="account in socialAccounts" :key="account.name">
                <a :href="account.url" target="_blank" rel="noopener noreferrer"
                  class="inline-flex min-h-11 items-center gap-2 rounded-lg border border-panel-muted/30 px-3 text-sm font-medium text-panel-ink transition-colors hover:border-panel-accent hover:text-panel-accent">
                  <FontAwesomeIcon :icon="account.icon" class="h-4 w-4" aria-hidden="true" />
                  {{ account.name }}
                  <span class="sr-only">({{ $t('accessibility.opensInNewTab') }})</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { usePersonalInfo } from '~/common/utils'

interface TimelinePeriod {
  period: string
  tasks: string[]
}

interface RawJob {
  company: string
  position: string
  type?: string
  startDate: string
  endDate: string
  responsibilities?: Array<string | { period: string; tasks: string[] }>
}

interface DisplayJob {
  company: string
  position: string
  type?: string
  startDate: string
  endDate: string
  bullets: string[]
  periods: TimelinePeriod[]
}

const { t, locale } = useI18n()
const localePath = useLocalePath()
const personalInfo = usePersonalInfo()

const experiences = computed<DisplayJob[]>(() =>
  ((personalInfo.value.experiences ?? []) as RawJob[]).map((job) => {
    const bullets: string[] = []
    const periods: TimelinePeriod[] = []
    for (const item of job.responsibilities ?? []) {
      if (typeof item === 'string') bullets.push(item)
      else periods.push({ period: item.period, tasks: item.tasks })
    }
    return {
      company: job.company,
      position: job.position,
      type: job.type,
      startDate: job.startDate,
      endDate: job.endDate,
      bullets,
      periods,
    }
  })
)

function isCurrent(job: DisplayJob) {
  return job.endDate.toLowerCase() === 'present' || job.endDate === 'حتى الآن'
}

const currentRole = computed(() => {
  const current = experiences.value.find(isCurrent) ?? experiences.value[0]
  return current ? `${current.position} · ${current.company}` : ''
})

const primaryCertificate = computed(() => personalInfo.value.certificates?.[0])

const locationLabel = computed(() => {
  const raw = (personalInfo.value.addresses?.[0] ?? {}) as {
    city?: string
    region?: string
    country?: string
    street?: string
  }
  const seen = new Set<string>()
  const parts: string[] = []
  for (const part of [raw.city, raw.region, raw.country, raw.street]) {
    if (!part) continue
    const key = part.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    parts.push(part)
  }
  return parts.join(locale.value === 'ar' ? '، ' : ', ')
})

const socialAccounts = computed(() => {
  const accounts = Object.values((personalInfo.value as unknown as {
    accounts?: Record<string, { icon: string; name: string; url: string }>
  }).accounts ?? {})
  return accounts.filter((account) => !account.url.startsWith('mailto:'))
})

const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  const email = personalInfo.value.email
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email)
    } else {
      const input = document.createElement('input')
      input.value = email
      input.setAttribute('readonly', '')
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }
    copied.value = true
    if (copiedTimer) clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    // Clipboard access is unavailable; the address remains visible and selectable.
  }
}

onBeforeUnmount(() => {
  if (copiedTimer) clearTimeout(copiedTimer)
})

useSeoMeta({
  title: computed(() => `${personalInfo.value.name} — ${personalInfo.value.title}`),
  description: computed(() => t('meta.homeDescription')),
  ogTitle: computed(() => `${personalInfo.value.name} — ${personalInfo.value.title}`),
  ogDescription: computed(() => t('meta.homeDescription')),
  ogType: 'website',
  ogUrl: computed(() => `https://sy.sa${localePath('/')}`),
  ogImage: 'https://sy.sa/profile-photo.jpg',
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => `${personalInfo.value.name} — ${personalInfo.value.title}`),
  twitterDescription: computed(() => t('meta.homeDescription')),
})
</script>
