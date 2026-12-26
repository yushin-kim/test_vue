<script setup lang="ts">
import { toast } from "vue-sonner";

import type { MemoJson } from "#shared/memos/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import DbError from "@/features/memos/DbError.vue";
import { apiErrorMessage } from "@/lib/api-error";

/**
 * useFetch: 처음 열 때는 서버가 먼저 읽어 완성된 HTML로 보내고, 그 결과를 브라우저가 이어받는다(두 번 읽지 않음).
 * 다른 페이지에서 링크로 넘어올 때는 브라우저가 읽는다. lazy라서 기다리지 않고 이동한 뒤 뼈대를 보여 준다.
 */
const { data: memos, error, refresh } = useFetch<MemoJson[]>("/api/memos", { lazy: true });

const inserting = ref(false);

async function insertSamples() {
  inserting.value = true;
  try {
    await $fetch("/api/memos/samples", { method: "POST" });
    await refresh();
  } catch (e) {
    toast.error(apiErrorMessage(e, "예시 메모를 넣지 못했어요. 다시 시도해 주세요."));
  }
  inserting.value = false;
}

// 서버와 브라우저의 시간대가 달라도 같은 글자가 나오게 시간대를 정해 둔다
const dateFormat = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Seoul",
});
</script>

<template>
  <DbError v-if="error" :error="error" />

  <div v-else-if="!memos" class="space-y-2" role="status" aria-label="메모 불러오는 중">
    <Skeleton v-for="i in 3" :key="i" class="h-10 w-full" />
  </div>

  <div
    v-else-if="memos.length === 0"
    class="flex flex-col items-center gap-3 rounded-lg border border-dashed py-8 text-center"
  >
    <p class="text-sm text-muted-foreground">아직 메모가 없어요. 예시 메모를 넣어 보세요.</p>
    <Button variant="outline" size="lg" :disabled="inserting" @click="insertSamples">예시 메모 3개 넣기</Button>
  </div>

  <Table v-else>
    <TableHeader>
      <TableRow>
        <TableHead class="w-16">id</TableHead>
        <TableHead>title</TableHead>
        <TableHead class="w-24">done</TableHead>
        <TableHead class="hidden w-44 sm:table-cell">created_at</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow v-for="memo in memos" :key="memo.id">
        <TableCell class="text-muted-foreground tabular-nums">{{ memo.id }}</TableCell>
        <TableCell class="max-w-64 truncate font-medium">{{ memo.title }}</TableCell>
        <TableCell>
          <Badge :variant="memo.done ? 'secondary' : 'outline'">{{ memo.done ? "완료" : "진행 중" }}</Badge>
        </TableCell>
        <TableCell class="hidden text-muted-foreground tabular-nums sm:table-cell">
          {{ dateFormat.format(new Date(memo.createdAt)) }}
        </TableCell>
      </TableRow>
    </TableBody>
  </Table>
</template>
