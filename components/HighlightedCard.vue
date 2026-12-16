<script setup lang="ts">
import type { HighlightPosition } from '~/common/enums';

defineProps<{
    highlightPosition?: HighlightPosition
}>();
</script>
<template>
    <div class="surface-card h-full p-6">
        <slot></slot>
    </div>
</template>
