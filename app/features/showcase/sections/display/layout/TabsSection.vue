<script setup lang="ts">
import { BarChart3Icon, CalendarIcon, KanbanSquareIcon } from "@lucide/vue";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import StatusTabPanels from "./StatusTabPanels.vue";
import StatusTabTriggers from "./StatusTabTriggers.vue";
</script>

<template>
  <ShowcaseSection
    id="tabs"
    title="Tabs"
    description="같은 자리에서 내용을 전환합니다. TabsList variant(default/line)와 orientation(horizontal/vertical)을 지원합니다. 768px 미만 보드에서 칸을 탭으로 바꿀 때 씁니다."
    class="space-y-8"
  >
    <DemoRow label='variant="default"' class="block">
      <Tabs default-value="doing" class="max-w-md">
        <TabsList>
          <StatusTabTriggers />
        </TabsList>
        <StatusTabPanels />
      </Tabs>
    </DemoRow>
    <DemoRow label='variant="line" · 아이콘 · disabled' class="block">
      <Tabs default-value="board" class="max-w-md">
        <TabsList variant="line">
          <TabsTrigger value="board">
            <KanbanSquareIcon />
            보드
          </TabsTrigger>
          <TabsTrigger value="calendar">
            <CalendarIcon />
            캘린더
          </TabsTrigger>
          <TabsTrigger value="stats" disabled>
            <BarChart3Icon />
            통계
          </TabsTrigger>
        </TabsList>
        <TabsContent value="board" class="pt-2 text-muted-foreground">
          칸 3개(할 일 · 진행 중 · 완료)로 카드를 관리합니다.
        </TabsContent>
        <TabsContent value="calendar" class="pt-2 text-muted-foreground">
          마감일 기준으로 카드를 달력에 배치합니다.
        </TabsContent>
      </Tabs>
    </DemoRow>
    <DemoRow label='orientation="vertical" (default / line)' class="grid gap-6 md:grid-cols-2">
      <Tabs orientation="vertical" default-value="todo">
        <TabsList>
          <StatusTabTriggers />
        </TabsList>
        <StatusTabPanels />
      </Tabs>
      <Tabs orientation="vertical" default-value="done">
        <TabsList variant="line">
          <StatusTabTriggers />
        </TabsList>
        <StatusTabPanels />
      </Tabs>
    </DemoRow>
  </ShowcaseSection>
</template>
