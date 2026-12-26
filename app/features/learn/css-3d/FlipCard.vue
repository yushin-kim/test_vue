<script setup lang="ts">
import { cn } from "@/lib/utils";

/** 앞면과 뒷면을 등을 맞대 붙여 두고 통째로 180도 돌린다 */
defineProps<{ question: string; answer: string }>();

const flipped = ref(false);
const face =
  "absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-lg border p-4 text-center backface-hidden";
</script>

<template>
  <button
    type="button"
    :aria-expanded="flipped"
    class="block h-36 w-full cursor-pointer rounded-lg outline-none perspective-midrange focus-visible:ring-3 focus-visible:ring-ring/50"
    @click="flipped = !flipped"
  >
    <span
      class="relative block size-full transition-transform duration-200 ease-standard transform-3d"
      :style="{ transform: flipped ? 'rotateY(180deg)' : 'none' }"
    >
      <!-- 보이지 않는 면은 스크린 리더도 읽지 않게 한다. 안 그러면 답이 미리 들린다 -->
      <span :aria-hidden="flipped" :class="cn(face, 'bg-card')">
        <span class="text-xs text-muted-foreground">질문</span>
        <span class="text-sm font-medium">{{ question }}</span>
      </span>
      <span
        :aria-hidden="!flipped"
        :class="cn(face, 'bg-accent text-accent-foreground')"
        style="transform: rotateY(180deg)"
      >
        <span class="text-xs">답</span>
        <span class="text-sm font-medium">{{ answer }}</span>
      </span>
    </span>
  </button>
</template>
