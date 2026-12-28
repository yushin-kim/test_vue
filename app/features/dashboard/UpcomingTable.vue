<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import DueLabel from "@/features/board/DueLabel.vue";
import StatusLabel from "@/features/board/StatusLabel.vue";
import TagList from "@/features/board/TagList.vue";
import { formatDate } from "@/features/cards/dates";
import type { StudyCard } from "@/features/cards/types";

/** 아직 끝나지 않은 카드 중 마감일이 있는 것을 마감 순으로 */
defineProps<{ cards: StudyCard[]; today: string }>();
</script>

<template>
  <Card class="shadow-none ring-border">
    <CardHeader>
      <CardTitle class="text-lg leading-7">마감 예정 카드</CardTitle>
      <CardDescription>완료하지 않은 카드를 마감일 순서로 보여 줍니다.</CardDescription>
    </CardHeader>
    <!-- 사이드바 때문에 화면 폭과 카드 폭이 다르므로, 카드 폭(@container)을 기준으로 열을 숨긴다 -->
    <CardContent class="@container">
      <p v-if="cards.length === 0" class="py-8 text-center text-sm text-muted-foreground">
        마감이 정해진 카드가 없어요.
      </p>
      <Table v-else>
        <TableHeader>
          <TableRow>
            <TableHead>제목</TableHead>
            <TableHead class="w-24">상태</TableHead>
            <TableHead class="hidden @3xl:table-cell">태그</TableHead>
            <TableHead class="hidden w-32 @lg:table-cell">마감일</TableHead>
            <TableHead class="w-24 text-right">남은 기간</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="card in cards" :key="card.id" class="group/row relative">
            <!-- w-full max-w-0: 남는 폭을 모두 쓰되, 긴 제목이 표를 밀어내지 않고 말줄임된다 -->
            <TableCell class="w-full max-w-0 truncate font-medium">
              <!-- after:inset-0: 줄 전체를 누를 수 있게 넓힌다 -->
              <NuxtLink
                :to="`/cards/${card.id}`"
                class="transition-colors outline-none group-hover/row:text-primary after:absolute after:inset-0 focus-visible:after:ring-3 focus-visible:after:ring-ring/50 focus-visible:after:ring-inset"
              >
                {{ card.title }}
              </NuxtLink>
            </TableCell>
            <TableCell><StatusLabel :status="card.status" /></TableCell>
            <TableCell class="hidden @3xl:table-cell">
              <TagList :tags="card.tags" :max="2" class="flex-nowrap" />
            </TableCell>
            <TableCell class="hidden text-muted-foreground tabular-nums @lg:table-cell">
              {{ card.dueDate ? formatDate(card.dueDate) : "-" }}
            </TableCell>
            <TableCell class="text-right"><DueLabel :due-date="card.dueDate" :today="today" /></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </CardContent>
  </Card>
</template>
