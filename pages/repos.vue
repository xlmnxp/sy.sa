<template>
    <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <header class="mb-8 max-w-2xl">
            <h1 class="text-3xl font-bold tracking-tight text-ink dark:text-ink-dark sm:text-4xl">
                {{ $t("repos.title") }}
            </h1>
            <p class="mt-3 text-muted dark:text-muted-dark">{{ $t("repos.intro") }}</p>
        </header>

        <RepoSearch v-model="searchQuery" v-model:sort-by="sortBy" />

        <div v-if="status == 'pending'" class="flex h-64 items-center justify-center">
            <LoadingIndicator />
        </div>

        <div v-else-if="error" role="alert"
            class="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-900 dark:border-red-800 dark:bg-red-950/50 dark:text-red-100">
            <p>{{ $t("repos.error") }}</p>
        </div>

        <div v-else-if="filteredRepos.length === 0" class="surface-card px-6 py-12 text-center">
            <p class="text-muted dark:text-muted-dark">{{ $t("repos.noResults") }}</p>
        </div>

        <TransitionGroup v-else name="repo-list" tag="div"
            class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <RepoCard v-for="repo in filteredRepos" :key="repo.id" :repo="repo" />
        </TransitionGroup>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePersonalInfo } from '~/common/utils'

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

const { t } = useI18n()
const localePath = useLocalePath()
const personalInfo = usePersonalInfo()

const { data: repos, status, error } = await useLazyFetch<Repository[]>(
    'https://api.github.com/users/xlmnxp/repos?per_page=100',
    {
        transform: (data) => data.map((repo) => ({
            id: repo.id,
            name: repo.name,
            html_url: repo.html_url,
            description: repo.description,
            language: repo.language,
            stargazers_count: repo.stargazers_count,
            forks_count: repo.forks_count,
            updated_at: repo.updated_at,
        })),
    }
)

const searchQuery = ref('')
const sortBy = ref('stars')

useSeoMeta({
    title: computed(() => `${personalInfo.value.name} — ${t("repos.title")}`),
    description: computed(() => t('meta.reposDescription')),
    ogTitle: computed(() => `${personalInfo.value.name} — ${t("repos.title")}`),
    ogDescription: computed(() => t('meta.reposDescription')),
    ogType: 'website',
    ogUrl: computed(() => `https://sy.sa${localePath('/repos')}`),
})

const filteredRepos = computed(() => {
    if (!repos.value) return []

    let filtered = [...repos.value]

    if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        filtered = filtered.filter(repo =>
            repo.name.toLowerCase().includes(query) ||
            (repo.description && repo.description.toLowerCase().includes(query))
        )
    }

    filtered.sort((a, b) => {
        switch (sortBy.value) {
            case 'stars':
                return b.stargazers_count - a.stargazers_count
            case 'name':
                return a.name.localeCompare(b.name)
            case 'updated':
                return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
            default:
                return 0
        }
    })

    return filtered
})
</script>

<style scoped>
.repo-list-move,
.repo-list-enter-active,
.repo-list-leave-active {
    transition: opacity 0.15s ease, transform 0.15s ease;
}

.repo-list-enter-from,
.repo-list-leave-to {
    opacity: 0;
    transform: translateY(12px);
}

.repo-list-leave-active {
    position: absolute;
}
</style>
