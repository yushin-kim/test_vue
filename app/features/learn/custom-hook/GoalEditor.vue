<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// 저장 방법은 컴포저블 안에 숨어 있고, 쓰는 쪽은 ref처럼 쓴다.
// app/composables/에 있는 함수는 Nuxt가 자동으로 import해 준다.
const { value: goal, remove } = useLocalStorage("learn:goal", "");
</script>

<template>
  <div class="flex gap-2">
    <Input v-model="goal" placeholder="예: 컴포저블 하나 만들기" aria-label="오늘의 목표" />
    <Button variant="outline" size="lg" :disabled="!goal" @click="remove">지우기</Button>
  </div>
</template>
