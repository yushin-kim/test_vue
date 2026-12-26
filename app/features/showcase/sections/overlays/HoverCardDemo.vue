<script setup lang="ts">
import { HashIcon } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import DemoRow from "@/features/showcase/DemoRow.vue";

import StatusLabel from "./StatusLabel.vue";

const TAG_COUNTS = [
  { label: "할 일", value: 4 },
  { label: "진행 중", value: 2 },
  { label: "완료", value: 9 },
];
</script>

<template>
  <DemoRow label="태그 미리보기">
    <HoverCard :open-delay="200" :close-delay="100">
      <HoverCardTrigger as-child>
        <button type="button" class="rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <Badge variant="secondary">
            <HashIcon />
            React
          </Badge>
        </button>
      </HoverCardTrigger>
      <HoverCardContent align="start" class="space-y-2">
        <p class="text-sm font-semibold">#React</p>
        <p class="text-xs text-muted-foreground">프론트엔드 스터디 보드에서 가장 많이 쓴 태그예요.</p>
        <dl class="grid grid-cols-3 gap-2 text-center">
          <div v-for="item in TAG_COUNTS" :key="item.label" class="rounded-md bg-muted p-2">
            <dt class="text-xs text-muted-foreground">{{ item.label }}</dt>
            <dd class="text-sm font-semibold tabular-nums">{{ item.value }}</dd>
          </div>
        </dl>
      </HoverCardContent>
    </HoverCard>
  </DemoRow>
  <DemoRow label="사용자 미리보기">
    <p class="text-sm">
      마지막 수정:
      <HoverCard :open-delay="200" :close-delay="100">
        <HoverCardTrigger as-child>
          <button
            type="button"
            class="font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:underline"
          >
            @김민지
          </button>
        </HoverCardTrigger>
        <HoverCardContent class="w-72">
          <div class="flex gap-3">
            <Avatar size="lg">
              <AvatarFallback>민지</AvatarFallback>
            </Avatar>
            <div class="space-y-1">
              <p class="text-sm font-semibold">김민지</p>
              <p class="text-xs text-muted-foreground">React 심화 스터디 · 보드 관리자</p>
              <div class="flex items-center gap-3 pt-1">
                <StatusLabel status="doing" />
                <span class="text-xs text-muted-foreground tabular-nums">카드 24개 작성</span>
              </div>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
      ·
      <span class="text-muted-foreground">2시간 전</span>
    </p>
  </DemoRow>
</template>
