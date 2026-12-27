<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { lessonHref, lessonParts, lessons } from "@/features/learn/lessons";

useHead({ title: "학습 목차" });

const parts = lessonParts.map((part) => ({
  ...part,
  // 번호는 전체 목록에서의 순서
  lessons: lessons.map((lesson, i) => ({ ...lesson, no: i + 1 })).filter((l) => l.part === part.id),
}));
</script>

<template>
  <div class="mx-auto max-w-5xl space-y-10">
    <header class="space-y-3">
      <h2 class="text-2xl leading-8 font-bold tracking-tight">학습 목차</h2>
      <p class="max-w-2xl text-sm text-muted-foreground">
        한 페이지에 주제를 하나씩 담았습니다. 예제를 직접 조작해 본 뒤, 아래쪽 ‘코드 보기’로 파일을 열어 고쳐 보세요.
        저장하면 화면에 바로 반영됩니다.
      </p>
    </header>

    <section v-for="part in parts" :key="part.id" :aria-labelledby="`part-${part.id}`" class="space-y-4">
      <div class="space-y-1">
        <h3 :id="`part-${part.id}`" class="text-lg leading-7 font-semibold">{{ part.title }}</h3>
        <p class="text-sm text-muted-foreground">{{ part.description }}</p>
      </div>
      <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="lesson in part.lessons" :key="lesson.slug">
          <!-- 카드 전체가 링크: 링크에 포커스 링, 카드에 hover-card -->
          <NuxtLink
            :to="lessonHref(lesson.slug)"
            class="group/lesson block h-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Card class="h-full hover-card shadow-none ring-border">
              <CardHeader>
                <div class="flex items-center gap-2 text-muted-foreground">
                  <component
                    :is="lesson.icon"
                    class="size-5 transition-colors group-hover/lesson:text-primary group-focus-visible/lesson:text-primary"
                    aria-hidden="true"
                  />
                  <span class="text-xs tabular-nums">{{ String(lesson.no).padStart(2, "0") }}</span>
                  <ArrowRight
                    class="ml-auto size-4 transition group-hover/lesson:translate-x-0.5 group-hover/lesson:text-primary group-focus-visible/lesson:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <CardTitle class="text-base transition-colors group-hover/lesson:text-accent-foreground">{{
                  lesson.title
                }}</CardTitle>
                <CardDescription>{{ lesson.summary }}</CardDescription>
              </CardHeader>
            </Card>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>
