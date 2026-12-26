<script setup lang="ts">
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import DemoRow from "@/features/showcase/DemoRow.vue";

import SheetBody from "./SheetBody.vue";

const SHEET_SIDES = [
  {
    side: "top",
    trigger: "위에서 열기",
    title: "빠른 필터",
    description: "보드에 보이는 카드를 태그와 마감일로 좁혀요.",
  },
  {
    side: "right",
    trigger: "오른쪽에서 열기",
    title: "카드 상세",
    description: "보드를 그대로 둔 채 카드 내용을 확인해요.",
  },
  {
    side: "bottom",
    trigger: "아래에서 열기",
    title: "선택한 카드 3개",
    description: "여러 카드를 한 번에 옮기거나 보관해요.",
  },
  {
    side: "left",
    trigger: "왼쪽에서 열기",
    title: "내 보드",
    description: "다른 학습 보드로 이동해요.",
  },
] as const;
</script>

<template>
  <DemoRow label='side="top" | "right" | "bottom" | "left"'>
    <Sheet v-for="{ side, trigger, title, description } in SHEET_SIDES" :key="side">
      <SheetTrigger as-child>
        <Button variant="outline" size="lg">{{ trigger }}</Button>
      </SheetTrigger>
      <SheetContent :side="side">
        <SheetHeader>
          <SheetTitle>{{ title }}</SheetTitle>
          <SheetDescription>{{ description }}</SheetDescription>
        </SheetHeader>
        <SheetBody :side="side" />
        <SheetFooter :class="side === 'top' || side === 'bottom' ? 'sm:flex-row sm:justify-end' : undefined">
          <SheetClose as-child>
            <Button variant="outline" size="lg">닫기</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  </DemoRow>
</template>
