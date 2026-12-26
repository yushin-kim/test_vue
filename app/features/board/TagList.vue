<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** 태그는 최대 3개만 보여 주고 나머지는 "+N" (DESIGN.md Components) */
const props = withDefaults(defineProps<{ tags: string[]; max?: number; class?: HTMLAttributes["class"] }>(), {
  max: 3,
});
const shown = computed(() => props.tags.slice(0, props.max));
const rest = computed(() => props.tags.slice(props.max));
</script>

<template>
  <div :class="cn('flex flex-wrap gap-1', props.class)">
    <Badge v-for="tag in shown" :key="tag" variant="secondary">{{ tag }}</Badge>
    <Badge v-if="rest.length > 0" variant="outline" :title="rest.join(', ')">+{{ rest.length }}</Badge>
  </div>
</template>
