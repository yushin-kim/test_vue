<script setup lang="ts">
import { ref } from "vue";
import { BotIcon } from "@lucide/vue";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { DirectionProvider } from "@/components/ui/direction";
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/components/ui/message";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import DemoRow from "@/features/showcase/DemoRow.vue";

import DirectionReadout from "./DirectionReadout.vue";

const dir = ref<"ltr" | "rtl">("ltr");

// 선택된 항목을 다시 누르면 빈 값이 오므로, 그때는 지금 방향을 유지한다.
function changeDir(value: unknown) {
  if (value === "ltr" || value === "rtl") dir.value = value;
}
</script>

<template>
  <DemoRow label="방향 선택">
    <ToggleGroup
      type="single"
      variant="outline"
      :model-value="dir"
      aria-label="글쓰기 방향"
      @update:model-value="changeDir"
    >
      <ToggleGroupItem value="ltr">LTR (왼쪽 → 오른쪽)</ToggleGroupItem>
      <ToggleGroupItem value="rtl">RTL (오른쪽 → 왼쪽)</ToggleGroupItem>
    </ToggleGroup>
  </DemoRow>

  <DemoRow
    label="DirectionProvider 안쪽 — Reka UI 컴포넌트(Slider)와 dir 속성을 따르는 레이아웃"
    class="flex-col items-stretch"
  >
    <DirectionProvider :dir="dir">
      <div :dir="dir" class="flex flex-col gap-4 rounded-lg border bg-background p-4">
        <DirectionReadout />
        <div class="flex flex-col gap-2">
          <p class="text-sm">오늘 목표 달성률</p>
          <Slider :default-value="[60]" :max="100" :step="10" aria-label="오늘 목표 달성률" class="max-w-xs" />
        </div>
        <Message>
          <MessageAvatar class="size-8">
            <BotIcon class="size-4" />
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>학습 도우미</MessageHeader>
            <Bubble variant="muted">
              <BubbleContent>방향을 바꾸면 아바타와 말풍선 위치가 반대로 바뀌어요.</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      </div>
    </DirectionProvider>
  </DemoRow>
</template>
