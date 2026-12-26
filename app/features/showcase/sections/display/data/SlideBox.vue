<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { cn } from "@/lib/utils";

/** 캐러셀 예제의 슬라이드 한 장. 기본 비율은 16:9이고 class로 바꿀 수 있다. */
const props = defineProps<{ index: number; label: string; class?: HTMLAttributes["class"] }>();
</script>

<template>
  <div :class="cn('flex aspect-video items-center justify-center rounded-lg border bg-muted', props.class)">
    <div class="text-center">
      <p class="text-xs text-muted-foreground tabular-nums">{{ props.index + 1 }}주차</p>
      <p class="text-sm font-medium">{{ props.label }}</p>
    </div>
  </div>
</template>
