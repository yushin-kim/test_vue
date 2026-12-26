<script setup lang="ts">
import { Search } from "@lucide/vue";

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { wait } from "@/features/learn/fake-server";

/** 예제 1. 입력이 멈춘 뒤에만 서버에 묻기 */
const words = ["Vue", "Vite", "Vue Router", "reactive", "useFetch", "useRoute", "useHead", "서버", "서버 렌더링"];

async function searchWords(query: string) {
  await wait(300);
  return words.filter((w) => w.toLowerCase().includes(query.toLowerCase()));
}

const text = ref("");
const typed = ref(0);
const sent = ref(0);
const result = ref<{ query: string; items: string[] } | null>(null);

const keyword = computed(() => text.value.trim());
const settled = useDebouncedValue(keyword, 400);

watch(text, () => typed.value++);

watch(settled, async (query) => {
  if (!query) return;
  let ignore = false;
  onWatcherCleanup(() => (ignore = true)); // await보다 먼저 등록해야 한다
  const items = await searchWords(query);
  if (ignore) return; // 그사이 검색어가 바뀌었으면 이전 결과는 버린다
  sent.value++;
  result.value = { query, items };
});

const message = computed(() => {
  if (!keyword.value) return "검색어를 입력해 보세요.";
  if (result.value?.query !== keyword.value) return "찾는 중...";
  if (result.value.items.length > 0) return result.value.items.join(", ");
  return `‘${keyword.value}’에 맞는 용어가 없어요. 더 짧은 말로 찾아보세요.`;
});
</script>

<template>
  <div class="space-y-3">
    <InputGroup class="sm:max-w-sm">
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput v-model="text" type="search" aria-label="용어 검색" placeholder="예: use, 서버" />
    </InputGroup>
    <p class="text-sm text-muted-foreground tabular-nums">
      글자마다 물었다면 {{ typed }}번 · 실제로 받은 응답 {{ sent }}번
    </p>
    <!-- 결과 줄의 높이를 고정해 입력하는 동안 화면이 흔들리지 않게 한다 -->
    <p role="status" class="min-h-6 text-sm">{{ message }}</p>
  </div>
</template>
