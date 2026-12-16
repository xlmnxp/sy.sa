<template>
    <div class="flex flex-col items-center justify-center gap-4" role="status" aria-live="polite">
        <span class="h-10 w-10 animate-spin rounded-full border-4 border-line border-t-accent dark:border-line-dark dark:border-t-accent-dark"
            aria-hidden="true"></span>
        <p class="text-sm text-muted dark:text-muted-dark">{{ $t('repos.loading') }}</p>
    </div>
</template>
