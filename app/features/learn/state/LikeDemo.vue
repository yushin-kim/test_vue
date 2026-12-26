<script setup lang="ts">
import { Heart } from "@lucide/vue";

import { Button } from "@/components/ui/button";

/** 예제 2. 켜고 끄기 (상태 두 개를 함께 바꾸기) */
const liked = ref(false);
const likes = ref(12);

function handleClick() {
  liked.value = !liked.value;
  likes.value += liked.value ? 1 : -1;
}
</script>

<template>
  <div class="flex items-center gap-3">
    <Button size="lg" variant="outline" :aria-pressed="liked" @click="handleClick">
      <!-- 조건에 따라 클래스 붙이기: { "클래스 이름": 조건 } -->
      <Heart :class="{ 'fill-primary text-primary': liked }" />
      {{ liked ? "좋아요 취소" : "좋아요" }}
    </Button>
    <span class="text-sm text-muted-foreground tabular-nums">{{ likes }}명이 좋아해요</span>
  </div>
</template>
