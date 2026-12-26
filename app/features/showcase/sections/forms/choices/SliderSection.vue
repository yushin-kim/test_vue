<script setup lang="ts">
import { ref } from "vue";

import { Label } from "@/components/ui/label";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import LabeledSlider from "./LabeledSlider.vue";

const minutes = ref([90]);
const difficulty = ref([2, 4]);
</script>

<template>
  <ShowcaseSection
    id="slider"
    title="Slider"
    description="범위 안에서 값을 고릅니다. v-model 배열의 길이만큼 손잡이가 생기며(범위 선택), 세로 방향과 disabled를 지원합니다."
  >
    <DemoRow label="단일 값 · step=10" class="block max-w-md space-y-3">
      <div class="flex items-center justify-between">
        <Label id="slider-minutes-label">하루 목표 학습 시간</Label>
        <span class="text-sm text-muted-foreground tabular-nums">{{ minutes[0] }}분</span>
      </div>
      <LabeledSlider v-model="minutes" aria-labelledby="slider-minutes-label" :min="0" :max="240" :step="10" />
    </DemoRow>
    <DemoRow label="범위 (손잡이 2개)" class="block max-w-md space-y-3">
      <div class="flex items-center justify-between">
        <Label id="slider-difficulty-label">난이도 범위</Label>
        <span class="text-sm text-muted-foreground tabular-nums">{{ difficulty[0] }} ~ {{ difficulty[1] }}단계</span>
      </div>
      <LabeledSlider
        v-model="difficulty"
        aria-labelledby="slider-difficulty-label"
        :thumb-labels="['최소 난이도', '최대 난이도']"
        :min="1"
        :max="5"
        :step="1"
        :min-steps-between-thumbs="0"
      />
    </DemoRow>
    <DemoRow label="disabled" class="block max-w-md">
      <LabeledSlider aria-label="진행률 (비활성)" :default-value="[60]" disabled />
    </DemoRow>
    <DemoRow label="orientation=vertical" class="h-40 gap-8">
      <LabeledSlider aria-label="주간 목표" orientation="vertical" :default-value="[40]" />
      <LabeledSlider
        :thumb-labels="['주간 범위 시작', '주간 범위 끝']"
        orientation="vertical"
        :default-value="[20, 70]"
      />
    </DemoRow>
  </ShowcaseSection>
</template>
