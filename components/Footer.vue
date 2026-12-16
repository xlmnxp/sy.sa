<template>
    <footer class="mt-20 border-t border-line bg-surface dark:border-line-dark dark:bg-surface-dark print:hidden">
        <div
            class="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted dark:text-muted-dark sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p class="max-w-prose text-balance">&copy; {{ year }} {{ personalInfo.name }}. {{ $t('home.allRightsReserved') }}</p>
            <p class="max-w-prose text-balance">{{ $t('home.footerTagline') }}</p>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { usePersonalInfo } from '~/common/utils'

const personalInfo = usePersonalInfo()
const year = new Date().getFullYear()
</script>
