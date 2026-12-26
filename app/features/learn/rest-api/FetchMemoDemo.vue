<script setup lang="ts">
import { Plus, RotateCw, Trash2 } from "@lucide/vue";

import type { MemoJson } from "#shared/memos/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

type LogEntry = { id: number; method: string; url: string; status: number; ms: number };

const memos = ref<MemoJson[] | null>(null);
const error = ref<string | null>(null);
const title = ref("");
const log = ref<LogEntry[]>([]);
let nextLogId = 1;

/** 브라우저의 fetch를 그대로 써서 요청을 보내고, 걸린 시간을 기록한다 */
async function request(method: string, url: string, body?: unknown) {
  const started = performance.now();
  const res = await fetch(url, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const ms = Math.round(performance.now() - started);
  log.value = [{ id: nextLogId++, method, url, status: res.status, ms }, ...log.value].slice(0, 6);
  return res;
}

const networkError = "서버에 연결하지 못했어요. 개발 서버가 켜져 있는지 확인해 주세요.";

// R: GET /api/memos
let latest = 0;
async function reload() {
  const id = ++latest;
  try {
    const res = await request("GET", "/api/memos");
    // fetch는 404나 500이어도 오류를 던지지 않는다. res.ok를 직접 확인해야 한다.
    const data = res.ok ? ((await res.json()) as MemoJson[]) : null;
    if (id !== latest) return; // 응답이 오기 전에 다시 요청했으면 이전 응답은 버린다
    if (data) memos.value = data;
    error.value = data ? null : `목록을 불러오지 못했어요. (HTTP ${res.status})`;
  } catch {
    if (id === latest) error.value = networkError;
  }
}

// 화면이 처음 뜬 뒤에 읽는다. 서버에서는 실행되지 않으므로 페이지 소스에는 메모가 없다. (useFetch와의 차이)
onMounted(reload);

/** 바꾸는 요청을 보내고, 성공하면 목록을 다시 읽는다 */
async function change(method: string, url: string, body?: unknown) {
  try {
    const res = await request(method, url, body);
    if (res.ok) {
      await reload();
      return true;
    }
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    error.value = data.error ?? `바꾸지 못했어요. (HTTP ${res.status})`;
  } catch {
    error.value = networkError;
  }
  return false;
}

// C: POST /api/memos
async function handleAdd() {
  if (await change("POST", "/api/memos", { title: title.value })) title.value = "";
}
// U: PATCH /api/memos/{id}
const handleToggle = (memo: MemoJson) => change("PATCH", `/api/memos/${memo.id}`, { done: !memo.done });
// D: DELETE /api/memos/{id}
const handleDelete = (memo: MemoJson) => change("DELETE", `/api/memos/${memo.id}`);
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-5">
    <div class="space-y-4 lg:col-span-3">
      <form class="flex gap-2" @submit.prevent="handleAdd">
        <Input v-model="title" placeholder="새 메모" aria-label="새 메모" />
        <Button type="submit" variant="outline" size="lg">
          <Plus />
          추가
        </Button>
        <Button type="button" variant="ghost" size="icon-lg" aria-label="목록 다시 불러오기" @click="reload">
          <RotateCw />
        </Button>
      </form>
      <p v-if="error" role="alert" class="text-sm text-destructive">{{ error }}</p>

      <template v-if="memos === null">
        <div v-if="!error" class="space-y-2" role="status" aria-label="메모 불러오는 중">
          <Skeleton v-for="i in 3" :key="i" class="h-12 w-full" />
        </div>
      </template>
      <p
        v-else-if="memos.length === 0"
        class="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground"
      >
        메모가 없어요. 위에서 추가해 보세요.
      </p>
      <ul v-else class="divide-y rounded-lg border">
        <li v-for="memo in memos" :key="memo.id" class="flex items-center gap-3 hover-row px-3 py-1.5">
          <Checkbox
            :model-value="memo.done"
            :aria-label="`${memo.title} 완료`"
            @update:model-value="handleToggle(memo)"
          />
          <span class="min-w-0 flex-1 truncate text-sm" :class="{ 'text-muted-foreground line-through': memo.done }">
            {{ memo.title }}
          </span>
          <span class="font-mono text-xs text-muted-foreground">#{{ memo.id }}</span>
          <Button variant="ghost" size="icon-lg" :aria-label="`${memo.title} 삭제`" @click="handleDelete(memo)">
            <Trash2 />
          </Button>
        </li>
      </ul>
    </div>

    <div class="space-y-2 lg:col-span-2">
      <p class="text-sm font-medium">보낸 요청 (최근 6개)</p>
      <p v-if="log.length === 0" class="text-sm text-muted-foreground">아직 보낸 요청이 없어요.</p>
      <ul v-else class="space-y-1 font-mono text-xs">
        <li v-for="entry in log" :key="entry.id" class="flex items-center gap-2 rounded-md bg-muted px-2 py-1.5">
          <Badge variant="outline" class="w-16 justify-center font-mono">{{ entry.method }}</Badge>
          <span class="min-w-0 flex-1 truncate">{{ entry.url }}</span>
          <span class="tabular-nums" :class="{ 'text-destructive': entry.status >= 400 }">{{ entry.status }}</span>
          <span class="text-muted-foreground tabular-nums">{{ entry.ms }}ms</span>
        </li>
      </ul>
    </div>
  </div>
</template>
