<script setup lang="ts">
import { Minus, Plus } from "@lucide/vue";

import { Button } from "@/components/ui/button";

/** 예제 1. 숫자 세기 */
// ref(처음 값): 화면이 기억할 값을 만든다. 스크립트에서는 count.value, 템플릿에서는 count로 쓴다.
const count = ref(0);
</script>

<template>
  <div class="flex items-center gap-3">
    <!-- 0 아래로는 못 내려가게 disabled를 건다 -->
    <Button variant="outline" size="icon-lg" aria-label="1 빼기" :disabled="count === 0" @click="count--">
      <Minus />
    </Button>
    <!-- count가 바뀌면 Vue가 이 숫자만 새로 그린다 -->
    <output aria-live="polite" class="w-12 text-center text-3xl font-bold tabular-nums">{{ count }}</output>
    <Button variant="outline" size="icon-lg" aria-label="1 더하기" @click="count++">
      <Plus />
    </Button>
    <Button size="lg" variant="ghost" :disabled="count === 0" @click="count = 0">초기화</Button>
  </div>
</template>
