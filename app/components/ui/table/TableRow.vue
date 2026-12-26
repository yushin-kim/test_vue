<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from 'cn'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <tr
    data-slot="table-row"
    :class="cn('hover-row data-[state=selected]:bg-muted border-b has-aria-expanded:bg-muted/50', props.class)"
  >
    <slot />
  </tr>
</template>
