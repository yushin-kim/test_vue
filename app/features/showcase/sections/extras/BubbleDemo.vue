<script setup lang="ts">
import { ThumbsUpIcon } from "@lucide/vue";

import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble";
import DemoRow from "@/features/showcase/DemoRow.vue";
</script>

<template>
  <DemoRow label="variant — default · secondary · muted · tinted · outline · ghost · destructive">
    <Bubble>
      <BubbleContent>default</BubbleContent>
    </Bubble>
    <Bubble variant="secondary">
      <BubbleContent>secondary</BubbleContent>
    </Bubble>
    <Bubble variant="muted">
      <BubbleContent>muted</BubbleContent>
    </Bubble>
    <Bubble variant="tinted">
      <BubbleContent>tinted</BubbleContent>
    </Bubble>
    <Bubble variant="outline">
      <BubbleContent>outline</BubbleContent>
    </Bubble>
    <Bubble variant="ghost">
      <BubbleContent>ghost</BubbleContent>
    </Bubble>
    <Bubble variant="destructive">
      <BubbleContent>답변을 만들지 못했어요. 다시 시도해 주세요.</BubbleContent>
    </Bubble>
  </DemoRow>

  <DemoRow label='BubbleGroup + align="end" + BubbleReactions' class="flex-col items-stretch">
    <BubbleGroup>
      <Bubble variant="muted">
        <BubbleContent>오늘 공부할 카드는 'ref 익히기'와 'watchEffect 정리' 두 개예요.</BubbleContent>
      </Bubble>
      <Bubble variant="muted" class="mb-3">
        <BubbleContent>어느 것부터 시작할까요?</BubbleContent>
        <BubbleReactions>
          <ThumbsUpIcon class="size-3.5" />
          <span class="text-xs tabular-nums">2</span>
        </BubbleReactions>
      </Bubble>
    </BubbleGroup>
    <BubbleGroup>
      <Bubble align="end">
        <BubbleContent>ref부터 할게요.</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>예제 코드도 같이 보여 주세요!</BubbleContent>
      </Bubble>
    </BubbleGroup>
  </DemoRow>

  <DemoRow label="링크 말풍선 (BubbleContent as-child) — 추천 질문">
    <Bubble variant="outline">
      <BubbleContent as-child>
        <a href="#code-block">ref 예제 코드 보기</a>
      </BubbleContent>
    </Bubble>
    <Bubble variant="outline">
      <BubbleContent as-child>
        <a href="#questionnaire">컴포저블 퀴즈 풀어 보기</a>
      </BubbleContent>
    </Bubble>
  </DemoRow>
</template>
