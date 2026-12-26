<script setup lang="ts">
import { ArrowLeft, ArrowRight, FileCode2 } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { lessonHref, lessons } from "./lessons";
import RichText from "./RichText.vue";

/**
 * 모든 학습 페이지가 같은 순서(배울 것 → 예제 → 파일 → 해 볼 것 → 이전/다음)로 보이게 하는 틀.
 * goals와 tryThis의 글에서 `백틱`으로 감싼 부분은 코드 모양으로 보인다.
 */
const props = defineProps<{
  slug: string;
  /** 이번 레슨에서 배울 것 */
  goals: string[];
  /** 같이 열어 볼 파일 (프로젝트 루트 기준 경로) */
  files: string[];
  /** 코드를 고쳐 보며 해 볼 것 */
  tryThis: string[];
}>();

const index = lessons.findIndex((l) => l.slug === props.slug);
const lesson = lessons[index]!;
const prev = lessons[index - 1];
const next = lessons[index + 1];

useHead({ title: lesson.title });

// vscode:// 주소는 이 PC에 설치된 VS Code에서 파일을 연다
const { projectRoot } = useRuntimeConfig().public;
const editorHref = (file: string) => encodeURI(`vscode://file/${projectRoot}/${file}`);
</script>

<template>
  <article class="mx-auto max-w-4xl space-y-8">
    <header class="space-y-3">
      <Badge variant="secondary" class="tabular-nums">학습 {{ index + 1 }} / {{ lessons.length }}</Badge>
      <h2 class="text-2xl leading-8 font-bold tracking-tight">{{ lesson.title }}</h2>
      <p class="text-sm text-muted-foreground">{{ lesson.summary }}</p>
    </header>

    <section aria-labelledby="goals" class="space-y-2">
      <h3 id="goals" class="text-base font-semibold">이번에 배울 것</h3>
      <ul class="list-disc space-y-1 pl-5 text-sm leading-6">
        <li v-for="goal in goals" :key="goal"><RichText :text="goal" /></li>
      </ul>
    </section>

    <div class="space-y-6"><slot /></div>

    <section aria-labelledby="files" class="space-y-2">
      <h3 id="files" class="text-base font-semibold">코드 보기</h3>
      <p class="text-sm text-muted-foreground">VS Code에서 파일을 열고 고친 뒤 저장하면, 이 화면에 바로 반영됩니다.</p>
      <ul class="space-y-1">
        <li v-for="file in files" :key="file">
          <a
            :href="editorHref(file)"
            class="inline-flex items-center gap-2 rounded-md hover-accent px-2 py-1 font-mono text-xs break-all text-muted-foreground"
          >
            <FileCode2 class="size-4 shrink-0" aria-hidden="true" />
            {{ file }}
          </a>
        </li>
      </ul>
    </section>

    <section aria-labelledby="try" class="space-y-2">
      <h3 id="try" class="text-base font-semibold">직접 해 볼 것</h3>
      <ol class="list-decimal space-y-1 pl-5 text-sm leading-6">
        <li v-for="item in tryThis" :key="item"><RichText :text="item" /></li>
      </ol>
    </section>

    <nav aria-label="이전·다음 학습" class="flex justify-between gap-4 border-t pt-6">
      <Button size="lg" variant="outline" as-child>
        <NuxtLink :to="prev ? lessonHref(prev.slug) : '/learn'">
          <ArrowLeft />
          {{ prev ? prev.title : "학습 목차" }}
        </NuxtLink>
      </Button>
      <Button v-if="next" size="lg" variant="outline" as-child>
        <NuxtLink :to="lessonHref(next.slug)">
          {{ next.title }}
          <ArrowRight />
        </NuxtLink>
      </Button>
    </nav>
  </article>
</template>
