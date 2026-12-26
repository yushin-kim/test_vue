<script setup lang="ts">
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const ROWS = [
  { label: "할 일 0개 완료", value: 0 },
  { label: "React 19 문서 읽기", value: 25 },
  { label: "이번 주 목표", value: 66 },
  { label: "운영체제 정리", value: 100 },
];

const value = ref(40);
</script>

<template>
  <ShowcaseSection id="progress" title="Progress" description="진행률 막대. 숫자 텍스트를 함께 보여 줍니다.">
    <div class="max-w-md space-y-4">
      <div v-for="row in ROWS" :key="row.label" class="space-y-1.5">
        <div class="flex justify-between text-sm">
          <span>{{ row.label }}</span>
          <span class="text-muted-foreground tabular-nums">{{ row.value }}%</span>
        </div>
        <Progress :model-value="row.value" :aria-label="row.label" />
      </div>
      <div class="space-y-1.5">
        <div class="flex justify-between text-sm">
          <span>굵기 변경 (h-2) · 버튼으로 조절</span>
          <span class="text-muted-foreground tabular-nums">{{ value }}%</span>
        </div>
        <Progress :model-value="value" class="h-2" aria-label="조절 가능한 진행률" />
        <div class="flex gap-2 pt-1">
          <Button size="sm" variant="outline" @click="value = Math.max(0, value - 20)">-20%</Button>
          <Button size="sm" variant="outline" @click="value = Math.min(100, value + 20)">+20%</Button>
        </div>
      </div>
    </div>
  </ShowcaseSection>
</template>
