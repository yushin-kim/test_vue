<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { statusMeta, type CardStatus } from "@/features/cards/types";
import { cn } from "@/lib/utils";

/** 상태는 색만으로 구분하지 않는다: 점 + 텍스트 (DESIGN.md 원칙 3) */
const props = defineProps<{ status: CardStatus; class?: HTMLAttributes["class"] }>();
const meta = computed(() => statusMeta[props.status]);
</script>

<template>
  <span :class="cn('inline-flex items-center gap-1.5 text-xs font-medium', props.class)">
    <span aria-hidden="true" :class="cn('size-2 rounded-full', meta.dotClass)" />
    {{ meta.label }}
  </span>
</template>
