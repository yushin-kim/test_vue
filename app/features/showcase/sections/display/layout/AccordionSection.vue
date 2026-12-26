<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { cardsByStatus, STATUS_LABEL, STATUSES } from "../study-data";
import StatusDot from "../StatusDot.vue";
</script>

<template>
  <ShowcaseSection
    id="accordion"
    title="Accordion"
    description="여러 항목을 접고 펼칩니다. type='single'(하나만 열림)과 type='multiple'(여러 개 열림), disabled 항목을 지원합니다."
    class="grid gap-8 md:grid-cols-2"
  >
    <DemoRow label='type="single" collapsible' class="block">
      <Accordion type="single" collapsible default-value="add">
        <AccordionItem value="add">
          <AccordionTrigger>카드는 어떻게 추가하나요?</AccordionTrigger>
          <AccordionContent class="text-muted-foreground">
            상단의 “카드 추가” 버튼을 누르고 제목, 설명, 태그, 마감일을 입력하세요.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="move">
          <AccordionTrigger>카드 상태는 어떻게 바꾸나요?</AccordionTrigger>
          <AccordionContent class="text-muted-foreground">
            카드를 다른 칸으로 끌어다 놓거나, 카드 메뉴에서 “칸 이동”을 고르세요.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="disabled" disabled>
          <AccordionTrigger>팀 보드 공유 (준비 중)</AccordionTrigger>
          <AccordionContent>곧 제공될 기능입니다.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </DemoRow>
    <DemoRow label='type="multiple" (상태별 카드)' class="block">
      <Accordion type="multiple" :default-value="['todo', 'doing']">
        <AccordionItem v-for="status in STATUSES" :key="status" :value="status">
          <AccordionTrigger>
            <span class="flex items-center gap-2">
              <StatusDot :status="status" />
              {{ STATUS_LABEL[status] }}
              <span class="text-muted-foreground tabular-nums">{{ cardsByStatus(status).length }}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <ul class="space-y-1 text-muted-foreground">
              <li v-for="card in cardsByStatus(status)" :key="card.id">{{ card.title }}</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </DemoRow>
  </ShowcaseSection>
</template>
