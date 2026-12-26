<script setup lang="ts">
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { cardsByStatus, STATUS_LABEL, STATUSES, STUDY_CARDS } from "../study-data";
import StatusDot from "../StatusDot.vue";
import StatusLabel from "../StatusLabel.vue";

// 스크롤이 생기도록 카드 목록을 4번 반복한다.
const many = Array.from({ length: 4 }).flatMap((_, round) =>
  STUDY_CARDS.map((card) => ({ ...card, key: `${card.id}-${round}` })),
);
</script>

<template>
  <ShowcaseSection
    id="scroll-area"
    title="Scroll Area"
    description="스타일이 통일된 스크롤 영역. 세로 기본, 가로는 ScrollBar orientation='horizontal'을 추가합니다."
    class="grid gap-6 *:min-w-0 md:grid-cols-2"
  >
    <DemoRow label="세로 (h-72)" class="block">
      <ScrollArea class="h-72 rounded-lg border">
        <div class="p-3">
          <p class="pb-2 text-sm font-medium">최근 카드 {{ many.length }}개</p>
          <div v-for="(card, index) in many" :key="card.key">
            <Separator v-if="index > 0" class="my-2" />
            <div class="flex items-center justify-between gap-2 text-sm">
              <span class="truncate">{{ card.title }}</span>
              <StatusLabel :status="card.status" class="shrink-0 text-xs text-muted-foreground" />
            </div>
          </div>
        </div>
      </ScrollArea>
    </DemoRow>
    <DemoRow label="가로 (칸 3개, 칸 폭 고정)" class="block">
      <ScrollArea class="w-full rounded-lg border whitespace-nowrap">
        <div class="flex w-max gap-3 p-3">
          <div v-for="status in STATUSES" :key="status" class="w-64 space-y-2 rounded-lg bg-muted p-3">
            <p class="flex items-center gap-2 text-sm font-medium">
              <StatusDot :status="status" />
              {{ STATUS_LABEL[status] }}
            </p>
            <div
              v-for="card in cardsByStatus(status)"
              :key="card.id"
              class="truncate rounded-md border bg-card p-3 text-sm"
            >
              {{ card.title }}
            </div>
          </div>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </DemoRow>
  </ShowcaseSection>
</template>
