<script setup lang="ts">
import { Search } from "@lucide/vue";

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { lessonHref, lessons } from "@/features/learn/lessons";

import HighlightText from "./HighlightText.vue";

/** 예제 2. 키보드만으로 찾아서 이동하는 레슨 찾기 */
const text = ref("");
const active = ref(0);

const query = computed(() => text.value.trim());
const found = computed(() =>
  lessons.filter((l) => `${l.title} ${l.summary}`.toLowerCase().includes(query.value.toLowerCase())).slice(0, 6),
);
const optionId = (slug: string) => `lesson-option-${slug}`;
const activeLesson = computed(() => found.value[active.value]);

// 결과가 바뀌면 첫 항목부터
watch(text, () => (active.value = 0));

function handleKeydown(event: KeyboardEvent) {
  const count = found.value.length;
  // 한글은 글자를 조합하는 중에도 Enter와 화살표가 들어온다. 조합이 끝나기 전에는 무시한다.
  if (event.isComposing || !activeLesson.value) return;

  if (event.key === "ArrowDown") {
    event.preventDefault(); // 커서가 글자 끝으로 가는 기본 동작을 막는다
    active.value = (active.value + 1) % count;
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    active.value = (active.value - 1 + count) % count;
  } else if (event.key === "Enter") {
    event.preventDefault();
    navigateTo(lessonHref(activeLesson.value.slug));
  }
}
</script>

<template>
  <div class="space-y-3">
    <InputGroup>
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <!-- 포커스는 입력칸에 그대로 두고, 고른 항목은 aria-activedescendant로 스크린 리더에 알린다 -->
      <InputGroupInput
        v-model="text"
        role="combobox"
        :aria-expanded="found.length > 0"
        aria-controls="lesson-results"
        :aria-activedescendant="activeLesson && optionId(activeLesson.slug)"
        aria-autocomplete="list"
        aria-label="레슨 찾기"
        placeholder="레슨 찾기 (예: 목록, watch, 폼)"
        @keydown="handleKeydown"
      />
    </InputGroup>
    <p class="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
      <Kbd>↑</Kbd><Kbd>↓</Kbd> 고르기 <Kbd>Enter</Kbd> 이동
    </p>
    <ul id="lesson-results" role="listbox" aria-label="레슨" class="divide-y rounded-lg border">
      <li
        v-for="(lesson, i) in found"
        :id="optionId(lesson.slug)"
        :key="lesson.slug"
        role="option"
        :aria-selected="i === active"
        class="cursor-pointer px-3 py-2 transition-colors"
        :class="{ 'bg-muted': i === active }"
        @mouseenter="active = i"
        @click="navigateTo(lessonHref(lesson.slug))"
      >
        <p class="text-sm font-medium"><HighlightText :text="lesson.title" :query="query" /></p>
        <p class="truncate text-xs text-muted-foreground"><HighlightText :text="lesson.summary" :query="query" /></p>
      </li>
    </ul>
    <p role="status" class="text-sm text-muted-foreground">
      {{ found.length === 0 ? `‘${query}’에 맞는 레슨이 없어요.` : `${found.length}개를 보여 주고 있어요.` }}
    </p>
  </div>
</template>
