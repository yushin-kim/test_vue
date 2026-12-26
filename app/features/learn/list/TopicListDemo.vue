<script setup lang="ts">
import { Plus, Search, Trash2 } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

type Topic = { id: number; title: string; done: boolean };

const topics = ref<Topic[]>([
  { id: 1, title: "템플릿 문법", done: true },
  { id: 2, title: "컴포넌트와 props", done: true },
  { id: 3, title: "ref와 computed", done: false },
  { id: 4, title: "v-for와 key", done: false },
]);
const query = ref("");
const newTitle = ref("");

// 상태에서 계산할 수 있는 값은 따로 저장하지 않고 computed로 만든다. 재료가 바뀔 때만 다시 계산된다.
const visible = computed(() => {
  const keyword = query.value.trim().toLowerCase();
  return topics.value.filter((t) => t.title.toLowerCase().includes(keyword));
});
const doneCount = computed(() => topics.value.filter((t) => t.done).length);

// Vue는 배열과 객체 안쪽의 변화까지 알아챈다. 새 배열을 만들지 않고 push로 바로 고쳐도 된다.
function addTopic() {
  const title = newTitle.value.trim();
  if (!title) return;
  const nextId = Math.max(0, ...topics.value.map((t) => t.id)) + 1;
  topics.value.push({ id: nextId, title, done: false });
  newTitle.value = "";
}

function remove(id: number) {
  topics.value = topics.value.filter((t) => t.id !== id);
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <InputGroup class="sm:max-w-xs">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput v-model="query" type="search" placeholder="주제 검색" aria-label="주제 검색" />
      </InputGroup>
      <p class="text-sm text-muted-foreground tabular-nums">전체 {{ topics.length }}개 · 완료 {{ doneCount }}개</p>
    </div>

    <p
      v-if="visible.length === 0"
      class="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground"
    >
      {{ topics.length === 0 ? "주제가 없어요. 아래에서 추가해 보세요." : "검색어와 맞는 주제가 없어요." }}
    </p>
    <ul v-else class="divide-y rounded-lg border">
      <!-- key: Vue가 어떤 항목이 바뀌었는지 구별하는 고유 값. 배열 순번(index) 대신 id를 쓴다 -->
      <li v-for="topic in visible" :key="topic.id" class="flex items-center gap-3 hover-row px-3 py-2">
        <!-- 항목의 값에 v-model을 바로 이을 수 있다 -->
        <Checkbox :id="`topic-${topic.id}`" v-model="topic.done" />
        <label
          :for="`topic-${topic.id}`"
          class="min-w-0 flex-1 truncate text-sm"
          :class="{ 'text-muted-foreground line-through': topic.done }"
        >
          {{ topic.title }}
        </label>
        <Button variant="ghost" size="icon-lg" :aria-label="`${topic.title} 삭제`" @click="remove(topic.id)">
          <Trash2 />
        </Button>
      </li>
    </ul>

    <form class="flex gap-2" @submit.prevent="addTopic">
      <Input v-model="newTitle" placeholder="새 학습 주제" aria-label="새 학습 주제" />
      <Button size="lg" type="submit" variant="outline" :disabled="!newTitle.trim()">
        <Plus />
        추가
      </Button>
    </form>
  </div>
</template>
