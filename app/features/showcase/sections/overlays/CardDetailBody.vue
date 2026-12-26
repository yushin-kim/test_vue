<script setup lang="ts">
import { CalendarClockIcon } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";

import StatusLabel from "./StatusLabel.vue";
</script>

<template>
  <div class="space-y-3 px-4 text-sm">
    <p class="text-muted-foreground">알고리즘 강의 6강을 듣고 DP 기본 문제 5개를 풀어 풀이를 노트에 정리한다.</p>
    <div class="flex flex-wrap items-center gap-2">
      <Badge variant="secondary">알고리즘</Badge>
      <Badge variant="secondary">코딩테스트</Badge>
    </div>
    <div class="flex items-center gap-3">
      <StatusLabel status="todo" />
      <span class="inline-flex items-center gap-1 text-xs text-overdue">
        <CalendarClockIcon class="size-4" />
        12월 2일 (수) · 3일 지남
      </span>
    </div>
  </div>
</template>
