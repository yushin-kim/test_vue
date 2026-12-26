<script setup lang="ts">
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const topics = [
  { id: 1, title: "컴포넌트와 props", level: "basic", minutes: 40 },
  { id: 2, title: "watch와 정리", level: "basic", minutes: 60 },
  { id: 3, title: "Suspense와 오류 경계", level: "advanced", minutes: 50 },
  { id: 4, title: "서버 렌더링", level: "advanced", minutes: 90 },
  { id: 5, title: "목록 렌더링", level: "basic", minutes: 30 },
];
const levels = [
  { value: "all", label: "전체" },
  { value: "basic", label: "기초" },
  { value: "advanced", label: "심화" },
];
const sorts = [
  { value: "default", label: "기본 순서" },
  { value: "short", label: "짧은 것부터" },
  { value: "long", label: "긴 것부터" },
];

const route = useRoute();
const router = useRouter();

// 주소가 곧 상태다. ref로 따로 저장하지 않고 route.query에서 계산한다.
// 주소는 누구나 고칠 수 있으므로, 모르는 값이면 기본값으로 바꿔 쓴다.
const level = computed(() => levels.find((l) => l.value === route.query.level)?.value ?? "all");
const sort = computed(() => sorts.find((s) => s.value === route.query.sort)?.value ?? "default");

const visible = computed(() =>
  topics
    .filter((t) => level.value === "all" || t.level === level.value)
    .sort((a, b) =>
      sort.value === "short" ? a.minutes - b.minutes : sort.value === "long" ? b.minutes - a.minutes : 0,
    ),
);

/** 지금 주소에서 key 하나만 바꾼 주소를 만든다. 기본값이면 undefined를 넣어 주소에서 뺀다. */
function withQuery(key: string, value: string, defaultValue: string) {
  return { query: { ...route.query, [key]: value === defaultValue ? undefined : value } };
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <nav aria-label="난이도" class="flex gap-1">
        <Button
          v-for="l in levels"
          :key="l.value"
          as-child
          size="lg"
          :variant="l.value === level ? 'secondary' : 'ghost'"
        >
          <!-- 링크로 만들면 뒤로 가기, 새 탭에서 열기가 그대로 동작한다 -->
          <NuxtLink :to="withQuery('level', l.value, 'all')" :aria-current="l.value === level ? 'true' : undefined">
            {{ l.label }}
          </NuxtLink>
        </Button>
      </nav>
      <!-- replace: 방문 기록을 남기지 않고 지금 주소만 바꾼다 -->
      <NativeSelect
        aria-label="정렬"
        :model-value="sort"
        @update:model-value="(v) => router.replace(withQuery('sort', String(v), 'default'))"
      >
        <NativeSelectOption v-for="s in sorts" :key="s.value" :value="s.value">{{ s.label }}</NativeSelectOption>
      </NativeSelect>
    </div>

    <ul class="divide-y rounded-lg border">
      <li v-for="topic in visible" :key="topic.id" class="flex items-center gap-3 px-3 py-2.5 text-sm">
        <span class="min-w-0 flex-1 truncate">{{ topic.title }}</span>
        <Badge variant="secondary">{{ topic.level === "basic" ? "기초" : "심화" }}</Badge>
        <span class="w-10 text-right text-muted-foreground tabular-nums">{{ topic.minutes }}분</span>
      </li>
    </ul>

    <p class="overflow-x-auto rounded-lg bg-muted px-3 py-2 font-mono text-xs">{{ route.fullPath }}</p>
  </div>
</template>
