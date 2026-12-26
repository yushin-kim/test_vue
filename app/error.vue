<script setup lang="ts">
import type { NuxtError } from "#app";

import { Button } from "@/components/ui/button";

const props = defineProps<{ error: NuxtError }>();
const notFound = computed(() => props.error.statusCode === 404);
</script>

<!-- 없는 주소이거나 화면을 그리다 오류가 났을 때 보이는 화면 -->
<template>
  <main class="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
    <p class="text-sm text-muted-foreground tabular-nums">{{ error.statusCode }}</p>
    <h1 class="text-2xl leading-8 font-bold tracking-tight">
      {{ notFound ? "페이지를 찾지 못했어요" : "화면을 보여 주지 못했어요" }}
    </h1>
    <p class="text-sm text-muted-foreground">
      {{ notFound ? "주소를 확인하거나 대시보드로 돌아가세요." : "잠시 후 다시 시도해 주세요." }}
    </p>
    <Button size="lg" variant="outline" @click="clearError({ redirect: '/' })">대시보드로 가기</Button>
  </main>
</template>
