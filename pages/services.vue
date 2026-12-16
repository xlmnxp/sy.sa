<template>
    <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
        <header class="mb-10 max-w-2xl">
            <h1 class="text-3xl font-bold tracking-tight text-ink dark:text-ink-dark sm:text-4xl">
                {{ $t("services.title") }}
            </h1>
            <p class="mt-3 text-muted dark:text-muted-dark">{{ $t("services.intro") }}</p>
        </header>

        <div class="space-y-8">
            <!-- Yggdrasil Network Section -->
            <section class="surface-card p-6 sm:p-8">
                <h2 class="text-xl font-semibold text-ink dark:text-ink-dark sm:text-2xl">
                    {{ $t("services.yggdrasil.title") }}
                </h2>
                <p class="mt-3 max-w-[65ch] leading-relaxed text-muted dark:text-muted-dark">
                    {{ $t("services.yggdrasil.description") }}
                </p>

                <div class="mt-6 space-y-6">
                    <div>
                        <h3 class="text-sm font-semibold text-ink dark:text-ink-dark">
                            {{ $t("services.yggdrasil.endpoints") }}
                        </h3>
                        <ul class="mt-3 space-y-2">
                            <li v-for="(url, protocol) in yggEndpoints" :key="protocol"
                                class="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                                <code
                                    class="break-all rounded-md bg-accent-soft px-2.5 py-1 font-mono text-sm text-accent dark:bg-accent-soft-dark dark:text-accent-dark">{{ url }}</code>
                                <span class="text-sm text-muted dark:text-muted-dark">{{ protocol }}</span>
                            </li>
                        </ul>
                    </div>

                    <div class="rounded-lg bg-warn-bg p-4 text-warn-ink dark:bg-warn-bg-dark dark:text-warn-ink-dark">
                        <h4 class="text-sm font-semibold">{{ $t("services.common.note") }}</h4>
                        <p class="mt-1 text-sm">{{ $t("services.common.disclaimer") }}</p>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-ink dark:text-ink-dark">
                            {{ $t("services.common.howToUse") }}
                        </h3>
                        <ol class="mt-2 list-decimal space-y-1.5 ps-5 text-sm leading-relaxed text-muted dark:text-muted-dark">
                            <li>{{ $t("services.yggdrasil.steps.one") }}</li>
                            <li>{{ $t("services.yggdrasil.steps.two") }}</li>
                            <li>{{ $t("services.yggdrasil.steps.three") }}</li>
                        </ol>
                    </div>
                </div>
            </section>

            <!-- Bridge46 Section -->
            <section class="surface-card p-6 sm:p-8">
                <h2 class="text-xl font-semibold text-ink dark:text-ink-dark sm:text-2xl">
                    {{ $t("services.bridge46.title") }}
                </h2>
                <p class="mt-3 max-w-[65ch] leading-relaxed text-muted dark:text-muted-dark">
                    {{ $t("services.bridge46.description") }}
                </p>

                <div class="mt-6 space-y-6">
                    <div>
                        <h3 class="text-sm font-semibold text-ink dark:text-ink-dark">
                            {{ $t("services.bridge46.urlLabel") }}
                        </h3>
                        <a href="https://bridge46.sy.sa/" target="_blank" rel="noopener noreferrer"
                            class="mt-3 inline-flex break-all rounded-md bg-accent-soft px-2.5 py-1 font-mono text-sm text-accent underline underline-offset-4 hover:no-underline dark:bg-accent-soft-dark dark:text-accent-dark">
                            https://bridge46.sy.sa/
                            <span class="sr-only">({{ $t("accessibility.opensInNewTab") }})</span>
                        </a>
                    </div>

                    <div class="rounded-lg bg-warn-bg p-4 text-warn-ink dark:bg-warn-bg-dark dark:text-warn-ink-dark">
                        <h4 class="text-sm font-semibold">{{ $t("services.common.note") }}</h4>
                        <ul class="mt-1 list-disc space-y-1 ps-5 text-sm">
                            <li>{{ $t("services.common.disclaimer") }}</li>
                            <li>{{ $t("services.common.noteSites") }}</li>
                            <li>{{ $t("services.common.noteHttps") }}</li>
                        </ul>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-ink dark:text-ink-dark">
                            {{ $t("services.common.howToUse") }}
                        </h3>
                        <p class="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted dark:text-muted-dark">
                            {{ $t("services.common.bridgeHowTo") }}
                            <code
                                class="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-xs text-accent dark:bg-accent-soft-dark dark:text-accent-dark">bridge46.sy.sa</code>
                            {{ $t("services.common.bridgeHowToAfter") }}
                        </p>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-ink dark:text-ink-dark">
                            {{ $t("services.common.features") }}
                        </h3>
                        <ul class="mt-2 list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-muted dark:text-muted-dark">
                            <li>{{ $t("services.common.featureBridge") }}</li>
                            <li>{{ $t("services.common.featurePublic") }}</li>
                            <li>{{ $t("services.common.featureNoRegistration") }}</li>
                            <li>
                                {{ $t("services.common.supportedProtocols") }}:
                                <ul class="mt-2 list-disc space-y-1 ps-5">
                                    <li>{{ $t("services.common.protocolHttp") }}</li>
                                    <li>{{ $t("services.common.protocolHttps") }}</li>
                                    <li>{{ $t("services.common.protocolWs") }}</li>
                                    <li>{{ $t("services.common.protocolWss") }}</li>
                                    <li>{{ $t("services.common.protocolMinecraft") }}</li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { usePersonalInfo } from '~/common/utils'

const { t } = useI18n()
const localePath = useLocalePath()
const personalInfo = usePersonalInfo()

const yggEndpoints = {
    'TCP': 'tcp://pp1.ygg.sy.sa:8441',
    'TLS': 'tls://pp1.ygg.sy.sa:8442',
    'QUIC': 'quic://pp1.ygg.sy.sa:8443'
}

useSeoMeta({
    title: computed(() => `${personalInfo.value.name} — ${t("services.title")}`),
    description: computed(() => t('meta.servicesDescription')),
    ogTitle: computed(() => `${personalInfo.value.name} — ${t("services.title")}`),
    ogDescription: computed(() => t('meta.servicesDescription')),
    ogType: 'website',
    ogUrl: computed(() => `https://sy.sa${localePath('/services')}`),
})
</script>
