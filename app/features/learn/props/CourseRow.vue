<script setup lang="ts">
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

// 부모가 넘겨줄 값의 이름과 타입. ?가 붙은 것은 생략할 수 있고, = 뒤가 기본값이다.
const { title, percent, tag = "기초" } = defineProps<{ title: string; percent: number; tag?: string }>();
</script>

<template>
  <li class="space-y-2 px-3 py-3">
    <div class="flex items-center gap-2 text-sm">
      <span class="min-w-0 flex-1 truncate font-medium">{{ title }}</span>
      <Badge variant="secondary">{{ tag }}</Badge>
      <span class="w-10 text-right text-muted-foreground tabular-nums">{{ percent }}%</span>
    </div>
    <Progress :model-value="percent" :aria-label="`${title} 진행률`" />
  </li>
</template>
