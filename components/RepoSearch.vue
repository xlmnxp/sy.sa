<template>
    <div class="mb-8 flex flex-col gap-4 sm:flex-row">
        <div class="relative flex-grow">
            <label for="repo-search" class="sr-only">{{ $t("repos.searchLabel") }}</label>
            <input id="repo-search" type="search" :value="modelValue"
                @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
                :placeholder="$t('repos.search')"
                class="min-h-11 w-full rounded-lg border border-line bg-surface px-4 py-2 pe-11 text-ink placeholder:text-muted focus:border-accent dark:border-line-dark dark:bg-surface-dark dark:text-ink-dark dark:placeholder:text-muted-dark dark:focus:border-accent-dark">
            <svg aria-hidden="true"
                class="pointer-events-none absolute end-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted dark:text-muted-dark"
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        </div>

        <div class="relative">
            <label for="repo-sort" class="sr-only">{{ $t("repos.sortLabel") }}</label>
            <select id="repo-sort" :value="sortBy"
                @change="$emit('update:sortBy', ($event.target as HTMLSelectElement).value)"
                class="min-h-11 w-full appearance-none rounded-lg border border-line bg-surface ps-4 pe-10 text-sm text-ink focus:border-accent dark:border-line-dark dark:bg-surface-dark dark:text-ink-dark dark:focus:border-accent-dark sm:min-w-52">
                <option value="stars">{{ $t("repos.sort.stars") }}</option>
                <option value="name">{{ $t("repos.sort.name") }}</option>
                <option value="updated">{{ $t("repos.sort.updated") }}</option>
            </select>
            <div class="pointer-events-none absolute inset-y-0 end-0 flex items-center px-3 text-muted dark:text-muted-dark">
                <svg aria-hidden="true" class="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20">
                    <path
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    modelValue: string
    sortBy: string
}>()

defineEmits<{
    'update:modelValue': [value: string]
    'update:sortBy': [value: string]
}>()
</script>
