<script setup lang="ts">
import { Skeleton } from "@/components/ui/skeleton";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import StatusDot from "../StatusDot.vue";
</script>

<template>
  <ShowcaseSection
    id="skeleton"
    title="Skeleton"
    description="불러오는 동안 자리를 잡아 둡니다. 보드에서는 카드 모양 스켈레톤 3개를 씁니다."
    class="space-y-6"
  >
    <DemoRow label="보드 칸 로딩 (카드 3개)" class="block">
      <div class="w-full max-w-xs space-y-2 rounded-lg bg-muted p-3">
        <div class="flex items-center gap-2 pb-1">
          <StatusDot status="todo" />
          <span class="text-sm font-medium">할 일</span>
          <Skeleton class="h-4 w-6 bg-background" />
        </div>
        <div v-for="i in 3" :key="i" class="space-y-3 rounded-md border bg-card p-3">
          <Skeleton class="h-4 w-4/5" />
          <Skeleton class="h-3 w-full" />
          <div class="flex gap-2">
            <Skeleton class="h-5 w-12 rounded-full" />
            <Skeleton class="h-5 w-14 rounded-full" />
            <Skeleton class="ml-auto h-4 w-16" />
          </div>
        </div>
      </div>
    </DemoRow>
    <DemoRow label="프로필 행">
      <Skeleton class="size-10 rounded-full" />
      <div class="space-y-2">
        <Skeleton class="h-4 w-40" />
        <Skeleton class="h-3 w-24" />
      </div>
    </DemoRow>
  </ShowcaseSection>
</template>
