<script setup lang="ts">
import type { MemoJson } from "#shared/memos/types";
import { Skeleton } from "@/components/ui/skeleton";
import DbError from "@/features/memos/DbError.vue";

import AddMemoForm from "./AddMemoForm.vue";
import MemoRow from "./MemoRow.vue";

/** R: 목록을 읽는 곳은 여기 하나다. 바꾸는 쪽(AddMemoForm, MemoRow)은 저장한 뒤 refresh를 불러 새 목록을 받는다. */
const { data: memos, error, refresh } = useFetch<MemoJson[]>("/api/memos", { lazy: true });

const doneCount = computed(() => memos.value?.filter((m) => m.done).length ?? 0);
</script>

<template>
  <DbError v-if="error" :error="error" />

  <div v-else-if="!memos" class="space-y-2" role="status" aria-label="메모 불러오는 중">
    <Skeleton class="h-9 w-full" />
    <Skeleton v-for="i in 3" :key="i" class="h-14 w-full" />
  </div>

  <div v-else class="space-y-4">
    <AddMemoForm :refresh="refresh" />
    <p class="text-sm text-muted-foreground tabular-nums">전체 {{ memos.length }}개 · 완료 {{ doneCount }}개</p>
    <p v-if="memos.length === 0" class="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground">
      메모가 없어요. 위에서 첫 메모를 추가해 보세요.
    </p>
    <ul v-else class="divide-y rounded-lg border">
      <MemoRow v-for="memo in memos" :key="memo.id" :memo="memo" :refresh="refresh" />
    </ul>
  </div>
</template>
