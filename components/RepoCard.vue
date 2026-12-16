<template>
    <article class="surface-card flex h-full flex-col p-6 transition-shadow duration-200 hover:shadow-md">
        <div class="flex items-start justify-between gap-3">
            <h2 class="text-lg font-semibold leading-snug">
                <a :href="repo.html_url" target="_blank" rel="noopener noreferrer"
                    class="text-ink underline-offset-4 hover:text-accent hover:underline dark:text-ink-dark dark:hover:text-accent-dark">
                    {{ repo.name }}
                    <span class="sr-only">({{ $t("accessibility.opensInNewTab") }})</span>
                </a>
            </h2>
            <div class="flex flex-none items-center gap-3 text-sm text-muted dark:text-muted-dark">
                <span v-if="repo.stargazers_count" class="inline-flex items-center gap-1 tabular-nums"
                    :title="`${repo.stargazers_count} ${$t('repos.stars')}`">
                    <svg aria-hidden="true" class="h-4 w-4" fill="currentColor" viewBox="0 0 16 16">
                        <path
                            d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z" />
                    </svg>
                    {{ repo.stargazers_count }}
                    <span class="sr-only">{{ $t("repos.stars") }}</span>
                </span>
                <span v-if="repo.forks_count" class="inline-flex items-center gap-1 tabular-nums"
                    :title="`${repo.forks_count} ${$t('repos.forks')}`">
                    <svg aria-hidden="true" class="h-4 w-4" fill="currentColor" viewBox="0 0 16 16">
                        <path
                            d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
                    </svg>
                    {{ repo.forks_count }}
                    <span class="sr-only">{{ $t("repos.forks") }}</span>
                </span>
            </div>
        </div>

        <p class="mt-3 mb-4 line-clamp-2 text-sm leading-relaxed text-muted dark:text-muted-dark">
            {{ repo.description || $t("repos.noDescription") }}
        </p>

        <div class="mt-auto flex flex-wrap gap-2">
            <span v-if="repo.language" class="chip text-xs">{{ repo.language }}</span>
            <span class="chip text-xs">
                {{ $t("repos.updated") }}: <span class="ms-1 tabular-nums">{{ formatDate(repo.updated_at) }}</span>
            </span>
        </div>
    </article>
</template>

<script setup lang="ts">
interface Repository {
    id: number
    name: string
    html_url: string
    description: string | null
    language: string | null
    stargazers_count: number
    forks_count: number
    updated_at: string
}

defineProps<{
    repo: Repository
}>()

const { locale } = useI18n()

function formatDate(dateString: string) {
    const date = new Date(dateString)
    const localeTag = locale.value === 'ar' ? 'ar-SA-u-ca-gregory' : 'en-US'
    return new Intl.DateTimeFormat(localeTag, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(date)
}
</script>

<style scoped>
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>
