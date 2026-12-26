<script setup lang="ts">
import { CalendarIcon, MoreHorizontalIcon } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { STATUS_LABEL, STUDY_CARDS } from "../study-data";
import StatusDot from "../StatusDot.vue";
import StatusLabel from "../StatusLabel.vue";

const doing = STUDY_CARDS[2]!;
const done = STUDY_CARDS[3]!;
</script>

<template>
  <ShowcaseSection
    id="card"
    title="Card"
    description="Header(Title/Description/Action) · Content · Footer 조합. size='sm'은 보드 카드처럼 촘촘한 곳에 씁니다."
  >
    <div class="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>이번 주 학습 목표</CardTitle>
          <CardDescription>12월 1일 (월) ~ 12월 7일 (일)</CardDescription>
          <CardAction>
            <Button variant="ghost" size="icon-sm" aria-label="더 보기">
              <MoreHorizontalIcon />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent class="space-y-3">
          <div class="flex items-center justify-between text-sm">
            <span class="text-muted-foreground">완료한 카드</span>
            <span class="font-medium tabular-nums">8 / 12</span>
          </div>
          <Progress :model-value="66" aria-label="주간 목표 진행률" />
        </CardContent>
        <CardFooter class="justify-between">
          <span class="text-xs text-muted-foreground">마지막 업데이트 12월 5일 (토)</span>
          <Button size="sm">카드 추가</Button>
        </CardFooter>
      </Card>

      <div class="space-y-3">
        <Card size="sm">
          <CardHeader>
            <CardTitle class="line-clamp-2">{{ doing.title }}</CardTitle>
            <CardDescription class="line-clamp-2">{{ doing.description }}</CardDescription>
            <CardAction>
              <Badge variant="outline">
                <StatusDot :status="doing.status" />
                {{ STATUS_LABEL[doing.status] }}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent class="flex flex-wrap items-center gap-2">
            <Badge v-for="tag in doing.tags" :key="tag" variant="secondary">{{ tag }}</Badge>
            <span class="ml-auto inline-flex items-center gap-1 text-xs text-overdue">
              <CalendarIcon class="size-3.5" />
              {{ doing.dueNote }}
            </span>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle>{{ done.title }}</CardTitle>
            <CardDescription>size="sm" · Footer 없음</CardDescription>
          </CardHeader>
          <CardContent class="flex items-center justify-between text-xs text-muted-foreground">
            <StatusLabel :status="done.status" />
            <span>{{ done.due }}</span>
          </CardContent>
        </Card>
      </div>
    </div>
  </ShowcaseSection>
</template>
