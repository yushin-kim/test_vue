<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { cn } from "@/lib/utils";

/**
 * 컨트롤 예제 페이지(/components)의 한 컴포넌트 섹션.
 * id는 목차 앵커로 쓰이므로 각 그룹의 toc.ts에 적은 id와 같아야 한다.
 */
const props = defineProps<{ id: string; title: string; description?: string; class?: HTMLAttributes["class"] }>();
</script>

<template>
  <section :id="props.id" class="scroll-mt-20 space-y-3">
    <div class="space-y-1">
      <h3 class="text-lg leading-7 font-semibold">
        {{ props.title }}
        <code class="ml-1 font-mono text-xs font-normal text-muted-foreground">{{ props.id }}</code>
      </h3>
      <p v-if="props.description" class="text-sm leading-5.5 text-muted-foreground">{{ props.description }}</p>
    </div>
    <div :class="cn('min-w-0 rounded-lg border bg-card p-4 sm:p-6', props.class)">
      <slot />
    </div>
  </section>
</template>
