<script setup lang="ts">
import { RotateCw } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import SlowStat from "./SlowStat.vue";

const names = ["today", "week", "month"];

// key를 바꾸면 세 칸을 버리고 처음부터 다시 만든다
const round = ref(1);
</script>

<template>
  <div class="space-y-4">
    <div class="grid gap-3 sm:grid-cols-3">
      <!-- ClientOnly: 서버에서는 기다리지 않고 뼈대만 보낸 뒤, 브라우저에서 읽기 시작한다 -->
      <ClientOnly v-for="name in names" :key="`${name}-${round}`">
        <Suspense>
          <SlowStat :name="name" />
          <template #fallback>
            <Skeleton class="h-20 w-full" />
          </template>
        </Suspense>
        <template #fallback>
          <Skeleton class="h-20 w-full" />
        </template>
      </ClientOnly>
    </div>
    <Button variant="outline" size="lg" @click="round++">
      <RotateCw />
      다시 불러오기
    </Button>
  </div>
</template>
