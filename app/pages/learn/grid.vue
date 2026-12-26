<script setup lang="ts">
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

// 이 페이지에는 상태(ref)가 없다. CSS만으로 반응형 배치를 만든다.
const courses = ["HTML·CSS", "JavaScript", "TypeScript", "Vue", "Nuxt", "PostgreSQL"];
const boxClass = "flex min-h-20 items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground";

const goals = [
  "`grid` + `grid-cols-*`로 열 나누기, `gap`으로 간격",
  "앞에 `sm:`, `lg:`를 붙여 화면 폭마다 열 수를 바꾸는 반응형 (모바일 먼저)",
  "`col-span-*`으로 한 칸을 여러 열에 걸치게 하기",
];
const files = ["app/pages/learn/grid.vue"];
const tryThis = [
  "예제 1에 `xl:grid-cols-4`를 추가하고 브라우저를 넓혀 보세요.",
  "예제 2의 사이드 영역을 왼쪽으로 옮겨 보세요. (`lg:order-first`)",
  "예제 1의 카드에 `hover-card` 대신 `hover-row`를 써 보고 차이를 비교해 보세요.",
];
</script>

<template>
  <LessonShell slug="grid" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제 1. 반응형 카드 격자"
      description="`grid gap-4 sm:grid-cols-2 lg:grid-cols-3` · 브라우저 폭을 줄였다 늘려 보세요."
    >
      <div class="space-y-4">
        <!-- 화면 폭 구간을 CSS만으로 표시: 각 구간에서 하나만 보인다 -->
        <Badge variant="secondary">
          <span class="sm:hidden">지금 1열 (640px 미만)</span>
          <span class="hidden sm:inline lg:hidden">지금 2열 (sm: 640px 이상)</span>
          <span class="hidden lg:inline">지금 3열 (lg: 1024px 이상)</span>
        </Badge>
        <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(course, i) in courses" :key="course">
            <Card class="hover-card shadow-none ring-border">
              <CardHeader>
                <CardDescription class="tabular-nums">{{ i + 1 }}단계</CardDescription>
                <CardTitle class="text-base">{{ course }}</CardTitle>
              </CardHeader>
            </Card>
          </li>
        </ul>
      </div>
    </LessonExample>

    <LessonExample
      title="예제 2. 대시보드 배치"
      description="`lg:grid-cols-3` 안에서 본문은 `lg:col-span-2`, 사이드는 1칸"
    >
      <div class="grid gap-4 lg:grid-cols-3">
        <div :class="boxClass" class="min-h-48 lg:col-span-2">본문 (lg:col-span-2)</div>
        <div class="grid gap-4">
          <div :class="boxClass">사이드 1</div>
          <div :class="boxClass">사이드 2</div>
        </div>
        <div :class="boxClass" class="lg:col-span-3">아래 전체 (lg:col-span-3)</div>
      </div>
    </LessonExample>
  </LessonShell>
</template>
