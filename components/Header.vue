<template>
    <header
        class="sticky top-0 z-40 border-b border-line/80 bg-canvas/90 backdrop-blur-md dark:border-line-dark/80 dark:bg-canvas-dark/90 print:hidden">
        <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
            <NuxtLink :to="localePath('/')"
                class="flex min-w-0 items-center rounded-md text-sm font-semibold tracking-tight sm:text-base">
                <span class="truncate">{{ personalInfo.name }}</span>
            </NuxtLink>

            <div class="hidden items-center gap-1 md:flex">
                <nav class="flex items-center" :aria-label="$t('navigation.primary')">
                    <NuxtLink :to="localePath('/')" class="nav-link">
                        {{ $t('navigation.home') }}
                    </NuxtLink>
                    <NuxtLink :to="localePath('/repos')" class="nav-link">
                        {{ $t('navigation.repositories') }}
                    </NuxtLink>
                    <NuxtLink :to="localePath('/services')" class="nav-link">
                        {{ $t('navigation.services') }}
                    </NuxtLink>
                </nav>
                <span aria-hidden="true" class="mx-2 h-5 w-px bg-line dark:bg-line-dark"></span>
                <NuxtLink :to="switchLocalePath(otherLocale)"
                    class="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-ink transition-colors hover:bg-accent-soft dark:text-ink-dark dark:hover:bg-accent-soft-dark"
                    :aria-label="$t('accessibility.switchLanguage')">
                    <svg aria-hidden="true" class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                    </svg>
                    {{ otherLocaleLabel }}
                </NuxtLink>
                <ThemeToggle />
            </div>

            <div class="flex items-center gap-1 md:hidden">
                <ThemeToggle />
                <button ref="triggerRef" type="button"
                    class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink transition-colors hover:bg-accent-soft dark:text-ink-dark dark:hover:bg-accent-soft-dark"
                    :aria-label="menuOpen ? $t('navigation.closeMenu') : $t('navigation.openMenu')"
                    :aria-expanded="menuOpen" aria-controls="mobile-menu" @click="menuOpen = !menuOpen">
                    <svg v-if="menuOpen" aria-hidden="true" class="h-6 w-6" fill="none" stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <svg v-else aria-hidden="true" class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </div>

        <Teleport to="body">
            <Transition name="menu">
                <div v-if="menuOpen" id="mobile-menu" ref="menuRef" role="dialog" aria-modal="true"
                    :aria-label="$t('navigation.mobileMenu')" :dir="dir"
                    class="fixed inset-0 z-50 flex flex-col bg-canvas px-6 py-4 text-ink dark:bg-canvas-dark dark:text-ink-dark md:hidden print:hidden">
                    <div class="flex h-8 items-center justify-between gap-4">
                        <span class="truncate text-sm font-semibold">{{ personalInfo.name }}</span>
                        <button ref="closeButtonRef" type="button"
                            class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink transition-colors hover:bg-accent-soft dark:text-ink-dark dark:hover:bg-accent-soft-dark"
                            :aria-label="$t('navigation.closeMenu')" @click="menuOpen = false">
                            <svg aria-hidden="true" class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <nav class="mt-10 flex flex-col gap-1" :aria-label="$t('navigation.mobileMenu')">
                        <NuxtLink :to="localePath('/')" class="mobile-link" @click="menuOpen = false">
                            {{ $t('navigation.home') }}
                        </NuxtLink>
                        <NuxtLink :to="localePath('/repos')" class="mobile-link" @click="menuOpen = false">
                            {{ $t('navigation.repositories') }}
                        </NuxtLink>
                        <NuxtLink :to="localePath('/services')" class="mobile-link" @click="menuOpen = false">
                            {{ $t('navigation.services') }}
                        </NuxtLink>
                    </nav>

                    <div class="mt-auto space-y-3 border-t border-line pt-6 dark:border-line-dark">
                        <NuxtLink :to="switchLocalePath(otherLocale)"
                            class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent dark:border-line-dark dark:text-ink-dark dark:hover:border-accent-dark dark:hover:text-accent-dark"
                            :aria-label="$t('accessibility.switchLanguage')" @click="menuOpen = false">
                            <svg aria-hidden="true" class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                            </svg>
                            {{ otherLocaleLabel }}
                        </NuxtLink>
                        <a v-if="personalInfo.cvUrl" :href="personalInfo.cvUrl" download class="btn-primary w-full"
                            @click="menuOpen = false">
                            <FontAwesomeIcon icon="fa-solid fa-download" class="h-4 w-4" aria-hidden="true" />
                            {{ $t('home.downloadCV') }}
                        </a>
                    </div>
                </div>
            </Transition>
        </Teleport>
    </header>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { usePersonalInfo } from '~/common/utils'

const personalInfo = usePersonalInfo()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()

const dir = computed(() => (locale.value === 'ar' ? 'rtl' : 'ltr'))
const otherLocale = computed(() => (locale.value === 'en' ? 'ar' : 'en'))
const otherLocaleLabel = computed(() => (locale.value === 'en' ? 'العربية' : 'English'))

const menuOpen = ref(false)
const triggerRef = ref<HTMLButtonElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)

watch(menuOpen, async (open) => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = open ? 'hidden' : ''
    await nextTick()
    if (open) closeButtonRef.value?.focus()
    else triggerRef.value?.focus()
})

function onKeydown(event: KeyboardEvent) {
    if (!menuOpen.value) return
    if (event.key === 'Escape') {
        menuOpen.value = false
        return
    }
    if (event.key !== 'Tab') return
    const focusable = menuRef.value?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    if (!focusable?.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
    }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKeydown)
    if (typeof document !== 'undefined') document.body.style.overflow = ''
})
</script>

<style scoped>
@reference "../assets/css/main.css";

.nav-link {
    @apply inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted transition-colors hover:text-ink dark:text-muted-dark dark:hover:text-ink-dark;
    position: relative;
}

.nav-link.router-link-exact-active {
    @apply font-semibold text-accent dark:text-accent-dark;
}

.nav-link.router-link-exact-active::after {
    content: '';
    position: absolute;
    inset-inline: 0.75rem;
    bottom: 0.35rem;
    height: 2px;
    border-radius: 9999px;
    background-color: currentColor;
}

.mobile-link {
    @apply rounded-lg px-3 py-3 text-2xl font-semibold text-ink transition-colors hover:bg-accent-soft dark:text-ink-dark dark:hover:bg-accent-soft-dark;
}

.mobile-link.router-link-exact-active {
    @apply text-accent dark:text-accent-dark;
}

.menu-enter-active,
.menu-leave-active {
    transition: opacity 0.18s ease;
}

.menu-enter-from,
.menu-leave-to {
    opacity: 0;
}
</style>
