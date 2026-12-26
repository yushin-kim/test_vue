<script setup lang="ts">
import { Skeleton } from "@/components/ui/skeleton";

/** 0.2초 안에 끝나면 아무것도 보이지 않는다. 뼈대가 번쩍였다 사라지면 오히려 느리고 어수선해 보인다. */
const show = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

onMounted(() => (timer = setTimeout(() => (show.value = true), 200)));
onUnmounted(() => clearTimeout(timer));
</script>

<template>
  <div role="status" aria-label="학습 주제 불러오는 중" class="space-y-2">
    <!-- 실제 목록과 같은 높이로 자리를 잡아 두면, 데이터가 와도 아래 내용이 밀리지 않는다 -->
    <Skeleton v-for="i in 3" :key="i" :class="show ? 'h-10 w-full' : 'invisible h-10 w-full'" />
  </div>
</template>
