<script setup lang="ts">
import { CalendarClockIcon } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import StatusLabel from "./StatusLabel.vue";

const props = defineProps<{ side: "top" | "right" | "bottom" | "left" }>();

const FILTER_TAGS = ["React", "알고리즘", "영어", "마감 임박"];
const MOVE_TARGETS = ["할 일", "진행 중", "완료"];
const BOARDS = ["정보처리기사 준비", "React 심화 스터디", "토익 900 목표"];
</script>

<template>
  <div v-if="props.side === 'top' || props.side === 'bottom'" class="flex flex-wrap gap-2 px-4">
    <Badge v-for="tag in props.side === 'top' ? FILTER_TAGS : MOVE_TARGETS" :key="tag" variant="secondary">
      {{ tag }}
    </Badge>
  </div>
  <div v-else-if="props.side === 'right'" class="space-y-3 px-4 text-sm">
    <p class="font-semibold">React 훅 정리</p>
    <p class="text-muted-foreground">useEffect 의존성 배열과 커스텀 훅 패턴을 예제로 정리한다.</p>
    <div class="flex items-center gap-3">
      <StatusLabel status="doing" />
      <span class="inline-flex items-center gap-1 text-xs text-due-soon">
        <CalendarClockIcon class="size-4" />
        12월 7일 (월) · D-2
      </span>
    </div>
  </div>
  <nav v-else class="grid gap-1 px-2">
    <Button v-for="board in BOARDS" :key="board" variant="ghost" size="lg" class="justify-start">
      {{ board }}
    </Button>
  </nav>
</template>
