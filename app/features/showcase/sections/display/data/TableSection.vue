<script setup lang="ts">
import { AlertCircleIcon, ClockIcon } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { STUDY_CARDS } from "../study-data";
import StatusLabel from "../StatusLabel.vue";

const ESTIMATE_HOURS: Record<string, number> = {
  "SB-101": 2,
  "SB-102": 3,
  "SB-103": 1.5,
  "SB-104": 2.5,
  "SB-105": 4,
};

const total = STUDY_CARDS.reduce((sum, card) => sum + (ESTIMATE_HOURS[card.id] ?? 0), 0);
</script>

<template>
  <ShowcaseSection
    id="table"
    title="Table"
    description="Header · Body · Footer · Caption 조합. 선택된 행은 data-state='selected'로 표시합니다."
  >
    <Table>
      <TableCaption>12월 첫째 주 학습 카드 목록</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead class="w-20">ID</TableHead>
          <TableHead>제목</TableHead>
          <TableHead>상태</TableHead>
          <TableHead>태그</TableHead>
          <TableHead>마감일</TableHead>
          <TableHead class="text-right">예상 시간</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow
          v-for="(card, index) in STUDY_CARDS"
          :key="card.id"
          :data-state="index === 1 ? 'selected' : undefined"
        >
          <TableCell class="font-mono text-xs text-muted-foreground">{{ card.id }}</TableCell>
          <TableCell class="font-medium">{{ card.title }}</TableCell>
          <TableCell>
            <StatusLabel :status="card.status" />
          </TableCell>
          <TableCell>
            <div class="flex gap-1">
              <Badge v-for="tag in card.tags.slice(0, 2)" :key="tag" variant="secondary">{{ tag }}</Badge>
              <Badge v-if="card.tags.length > 2" variant="outline">+{{ card.tags.length - 2 }}</Badge>
            </div>
          </TableCell>
          <TableCell>
            <span class="inline-flex items-center gap-2">
              {{ card.due }}
              <span v-if="card.dueState === 'soon'" class="inline-flex items-center gap-1 text-xs text-due-soon">
                <ClockIcon class="size-3.5" />
                {{ card.dueNote }}
              </span>
              <span v-if="card.dueState === 'overdue'" class="inline-flex items-center gap-1 text-xs text-overdue">
                <AlertCircleIcon class="size-3.5" />
                {{ card.dueNote }}
              </span>
            </span>
          </TableCell>
          <TableCell class="text-right tabular-nums">{{ ESTIMATE_HOURS[card.id] }}시간</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell :colspan="5">합계 ({{ STUDY_CARDS.length }}개)</TableCell>
          <TableCell class="text-right tabular-nums">{{ total }}시간</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  </ShowcaseSection>
</template>
