<script setup lang="ts">
import { cn } from "@/lib/utils";

import TowerFace from "./TowerFace.vue";

/** 사각형 다섯 장으로 만든 기둥 (바닥은 보이지 않아 뺐다) */
const props = defineProps<{ x: number; height: number; highlight: boolean }>();

const WIDTH = 26; // 기둥의 가로·세로
const half = WIDTH / 2;

const color = computed(() => (props.highlight ? "bg-primary" : "bg-status-todo"));

// 면마다 밝기를 다르게 하면 빛을 받은 것처럼 보인다
const sides = [
  { transform: `translateZ(${half}px)`, light: "brightness-90" },
  { transform: `rotateY(180deg) translateZ(${half}px)`, light: "brightness-90" },
  { transform: `rotateY(90deg) translateZ(${half}px)`, light: "brightness-75" },
  { transform: `rotateY(-90deg) translateZ(${half}px)`, light: "brightness-75" },
];
</script>

<template>
  <!-- CSS에서는 아래쪽이 +y라서, 바닥 위에 세우려면 높이의 절반만큼 위(-y)로 올린다 -->
  <div class="absolute transform-3d" :style="{ transform: `translate3d(${x}px, ${-height / 2}px, 0)` }">
    <TowerFace
      v-for="side in sides"
      :key="side.transform"
      :width="WIDTH"
      :height="height"
      :transform="side.transform"
      :class="cn(color, side.light)"
    />
    <TowerFace
      :width="WIDTH"
      :height="WIDTH"
      :transform="`rotateX(90deg) translateZ(${height / 2}px)`"
      :class="cn(color, 'brightness-110')"
    />
  </div>
</template>
