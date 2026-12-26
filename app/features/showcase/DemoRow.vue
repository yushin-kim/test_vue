<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { cn } from "@/lib/utils";

/** 섹션 안에서 변형(variant)·상태를 한 줄씩 보여 줄 때 쓰는 라벨 + 내용 행. */
const props = defineProps<{ label: string; class?: HTMLAttributes["class"] }>();
</script>

<template>
  <div class="space-y-2 not-first:mt-6">
    <p class="text-xs font-medium text-muted-foreground">{{ props.label }}</p>
    <!-- *:max-w-full *:min-w-0: 넓은 표·코드·가로 스크롤 목록이 화면 밖으로 밀어내지 않고 자기 안에서 스크롤되게 한다 -->
    <div :class="cn('flex flex-wrap items-center gap-3 *:max-w-full *:min-w-0', props.class)">
      <slot />
    </div>
  </div>
</template>
