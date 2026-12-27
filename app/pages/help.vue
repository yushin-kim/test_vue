<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";

import { mainNav, plannedNav } from "@/components/layout/nav";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import DueLabel from "@/features/board/DueLabel.vue";
import StatusLabel from "@/features/board/StatusLabel.vue";
import { DUE_SOON_DAYS, addDays } from "@/features/cards/dates";
import { SAMPLE_TODAY } from "@/features/cards/sample-data";
import { codeMap, faqs, firstSteps, screenGuides } from "@/features/help/content";
import { lessonHref, lessonParts, lessons } from "@/features/learn/lessons";
import RichText from "@/features/learn/RichText.vue";

useHead({ title: "도움말" });

const sections = [
  { id: "screens", title: "화면 안내" },
  { id: "start", title: "처음이라면" },
  { id: "labels", title: "표시 읽는 법" },
  { id: "lessons", title: "레슨 요약" },
  { id: "faq", title: "자주 묻는 질문" },
  { id: "code", title: "코드 위치" },
];

const screens = mainNav.flatMap((item) => {
  const guide = screenGuides[item.href];
  return guide ? [{ ...item, ...guide }] : [];
});
const planned = plannedNav.map((item) => item.title).join(", ");

const parts = lessonParts.map((part) => ({ ...part, lessons: lessons.filter((l) => l.part === part.id) }));

const statusHelp = [
  { status: "todo", text: "아직 시작하지 않은 주제" },
  { status: "doing", text: "지금 공부하고 있는 주제" },
  { status: "done", text: "공부를 마친 주제" },
] as const;

// 실제 화면과 같은 컴포넌트로 보여 주려고, 기준일에서 날짜를 더하고 빼 예시를 만든다
const dueHelp = [
  { dueDate: addDays(SAMPLE_TODAY, DUE_SOON_DAYS + 4), text: "마감까지 남은 날짜" },
  { dueDate: addDays(SAMPLE_TODAY, DUE_SOON_DAYS - 1), text: `마감 임박. ${DUE_SOON_DAYS}일 이내로 남은 카드` },
  { dueDate: SAMPLE_TODAY, text: "오늘이 마감인 카드" },
  { dueDate: addDays(SAMPLE_TODAY, -2), text: "마감이 지난 카드" },
];

// 펼침 항목: 줄 전체에 배경을 깔아 어디를 누르는지 보이게 하고, 기본 밑줄 효과는 끈다
const triggerClass = "rounded-none px-4 py-3 hover-row hover:no-underline";
</script>

<template>
  <div class="mx-auto max-w-4xl space-y-10">
    <header class="space-y-3">
      <h2 class="text-2xl leading-8 font-bold tracking-tight">도움말</h2>
      <p class="max-w-2xl text-sm leading-6 text-muted-foreground">
        StudyBoard는 공부 계획을 카드로 관리하는 화면을 만들며 Vue와 Nuxt를 배우는 학습용 사이트입니다. 레슨
        {{ lessons.length }}개와 화면 부품 예제가 있고, 대시보드는 샘플 데이터로 보여 줍니다.
      </p>
      <nav aria-label="도움말 목차" class="flex flex-wrap gap-2">
        <a
          v-for="s in sections"
          :key="s.id"
          :href="`#${s.id}`"
          class="rounded-full border hover-accent px-3 py-1 text-xs font-medium"
        >
          {{ s.title }}
        </a>
      </nav>
    </header>

    <section id="screens" aria-labelledby="screens-title" class="scroll-mt-20 space-y-3">
      <h3 id="screens-title" class="text-lg leading-7 font-semibold">화면 안내</h3>
      <ul class="grid gap-4">
        <li
          v-for="screen in screens"
          :key="screen.href"
          class="group/screen relative flex gap-3 rounded-lg hover-card bg-card p-4 ring-1 ring-border"
        >
          <component
            :is="screen.icon"
            class="mt-0.5 size-5 shrink-0 text-muted-foreground transition-colors group-hover/screen:text-primary"
            aria-hidden="true"
          />
          <div class="min-w-0 flex-1 space-y-1 text-sm leading-6">
            <!-- after:inset-0: 링크 이름은 제목만 읽히게 두고, 누를 수 있는 영역만 카드 전체로 넓힌다 -->
            <NuxtLink
              :to="screen.href"
              class="font-semibold outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
            >
              {{ screen.title }}
            </NuxtLink>
            <p>{{ screen.summary }}</p>
            <ul class="list-disc space-y-1 pl-5 text-muted-foreground">
              <li v-for="tip in screen.tips" :key="tip"><RichText :text="tip" /></li>
            </ul>
          </div>
          <ArrowRight
            class="mt-1 size-4 shrink-0 text-muted-foreground transition group-hover/screen:translate-x-0.5 group-hover/screen:text-primary"
            aria-hidden="true"
          />
        </li>
      </ul>
      <p class="text-sm text-muted-foreground">메뉴에 ‘예정’으로 표시된 화면({{ planned }})은 아직 열 수 없습니다.</p>
    </section>

    <section id="start" aria-labelledby="start-title" class="scroll-mt-20 space-y-3">
      <h3 id="start-title" class="text-lg leading-7 font-semibold">처음이라면</h3>
      <ol class="list-decimal space-y-1 pl-5 text-sm leading-6">
        <li v-for="step in firstSteps" :key="step">{{ step }}</li>
      </ol>
    </section>

    <section id="labels" aria-labelledby="labels-title" class="scroll-mt-20 space-y-3">
      <h3 id="labels-title" class="text-lg leading-7 font-semibold">표시 읽는 법</h3>
      <div class="grid gap-4 sm:grid-cols-2">
        <div class="space-y-3 rounded-lg border p-4">
          <h4 class="text-sm font-semibold">카드 상태</h4>
          <dl class="space-y-2 text-sm">
            <div v-for="row in statusHelp" :key="row.status" class="flex items-center gap-3">
              <dt class="w-20 shrink-0"><StatusLabel :status="row.status" /></dt>
              <dd class="text-muted-foreground">{{ row.text }}</dd>
            </div>
          </dl>
        </div>
        <div class="space-y-3 rounded-lg border p-4">
          <h4 class="text-sm font-semibold">남은 기간</h4>
          <dl class="space-y-2 text-sm">
            <div v-for="row in dueHelp" :key="row.dueDate" class="flex items-center gap-3">
              <dt class="w-20 shrink-0"><DueLabel :due-date="row.dueDate" :today="SAMPLE_TODAY" /></dt>
              <dd class="text-muted-foreground">{{ row.text }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section id="lessons" aria-labelledby="lessons-title" class="scroll-mt-20 space-y-3">
      <div>
        <h3 id="lessons-title" class="text-lg leading-7 font-semibold">레슨 요약</h3>
        <p class="text-sm text-muted-foreground">묶음을 펼치면 레슨마다 무엇을 배우는지 볼 수 있습니다.</p>
      </div>
      <Accordion type="multiple" class="overflow-hidden rounded-lg border">
        <AccordionItem v-for="part in parts" :key="part.id" :value="part.id">
          <AccordionTrigger :class="triggerClass">
            <span>
              {{ part.title }}
              <span class="ml-1 font-normal text-muted-foreground tabular-nums">{{ part.lessons.length }}개</span>
              <span class="block font-normal text-muted-foreground">{{ part.description }}</span>
            </span>
          </AccordionTrigger>
          <!-- 줄 전체가 링크라서 AccordionContent가 링크에 넣는 밑줄은 끈다 -->
          <AccordionContent class="px-2 [&_a]:no-underline">
            <ul>
              <li v-for="lesson in part.lessons" :key="lesson.slug">
                <NuxtLink
                  :to="lessonHref(lesson.slug)"
                  class="group/lesson flex items-center gap-3 rounded-md hover-row px-2 py-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <component
                    :is="lesson.icon"
                    class="size-4 shrink-0 text-muted-foreground transition-colors group-hover/lesson:text-primary"
                    aria-hidden="true"
                  />
                  <span class="min-w-0">
                    <span class="block font-medium">{{ lesson.title }}</span>
                    <span class="block text-muted-foreground">{{ lesson.summary }}</span>
                  </span>
                </NuxtLink>
              </li>
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>

    <section id="faq" aria-labelledby="faq-title" class="scroll-mt-20 space-y-3">
      <h3 id="faq-title" class="text-lg leading-7 font-semibold">자주 묻는 질문</h3>
      <Accordion type="multiple" class="overflow-hidden rounded-lg border">
        <AccordionItem v-for="faq in faqs" :key="faq.id" :value="faq.id">
          <AccordionTrigger :class="triggerClass">{{ faq.question }}</AccordionTrigger>
          <AccordionContent class="px-4 leading-6 text-muted-foreground"
            ><RichText :text="faq.answer"
          /></AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>

    <section id="code" aria-labelledby="code-title" class="scroll-mt-20 space-y-3">
      <h3 id="code-title" class="text-lg leading-7 font-semibold">코드 위치</h3>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>폴더</TableHead>
            <TableHead>내용</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="row in codeMap" :key="row.path">
            <TableCell class="font-mono text-xs">{{ row.path }}</TableCell>
            <TableCell class="whitespace-normal">{{ row.role }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </section>
  </div>
</template>
