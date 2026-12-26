<script setup lang="ts">
import { Settings } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Code from "@/features/learn/Code.vue";
import FlexPlayground from "@/features/learn/flex/FlexPlayground.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

const goals = [
  "`flex`로 요소를 한 줄에 늘어놓고 `gap`으로 간격 주기",
  "주축 정렬 `justify-*`과 교차축 정렬 `items-*`의 차이 (방향을 세로로 바꾸면 축도 바뀜)",
  "긴 글이 넘치지 않게 하는 `min-w-0` + `truncate` 조합",
];
const files = [
  "app/features/learn/flex/FlexPlayground.vue",
  "app/features/learn/flex/OptionGroup.vue",
  "app/pages/learn/flex.vue",
];
const tryThis = [
  "예제 1에 ‘줄바꿈(flex-wrap)’ 옵션을 추가하고 상자를 8개로 늘려 보세요.",
  "예제 2의 사용자 줄에서 `min-w-0`을 지우고 브라우저 폭을 줄여 보세요. 무엇이 달라지나요?",
  "헤더 줄을 모바일에서는 세로로 쌓이게 바꿔 보세요. (`flex-col sm:flex-row`)",
];
</script>

<template>
  <LessonShell slug="flex" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제 1. 정렬 바꿔 보기"
      description="버튼을 눌러 클래스를 바꾸면 상자 배치가 어떻게 달라지는지 보세요."
    >
      <FlexPlayground />
    </LessonExample>

    <!-- 이 예제는 상태가 없으므로 페이지 파일에 바로 썼다 -->
    <LessonExample title="예제 2. 자주 쓰는 모양" description="실제 화면에서 가장 많이 쓰는 flex 조합 두 가지">
      <div class="space-y-6">
        <div class="space-y-2">
          <p class="text-xs text-muted-foreground">헤더 줄: <Code>flex items-center justify-between</Code></p>
          <div class="flex items-center justify-between rounded-lg border p-3">
            <h4 class="font-semibold">이번 주 학습</h4>
            <div class="flex gap-2">
              <Button variant="outline" size="lg">필터</Button>
              <Button size="lg" variant="secondary">새로 만들기</Button>
            </div>
          </div>
        </div>

        <div class="space-y-2">
          <p class="text-xs text-muted-foreground">
            아이콘 + 글 + 버튼: 가운데 글에 <Code>min-w-0 flex-1</Code>, 글에 <Code>truncate</Code>
          </p>
          <div class="flex items-center gap-3 rounded-lg border p-3">
            <Avatar>
              <AvatarFallback>YK</AvatarFallback>
            </Avatar>
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-medium">
                yskim · 아주 긴 이름이나 설명이 들어와도 한 줄에서 말줄임표로 잘리는지 확인하는 문장
              </p>
              <p class="truncate text-xs text-muted-foreground">Vue 학습 중</p>
            </div>
            <Button variant="ghost" size="icon-lg" aria-label="설정">
              <Settings />
            </Button>
          </div>
        </div>
      </div>
    </LessonExample>
  </LessonShell>
</template>
