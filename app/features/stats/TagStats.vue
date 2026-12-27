<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const MAX_ROWS = 8;

const props = defineProps<{ rows: { tag: string; total: number; done: number }[] }>();
const shown = computed(() => props.rows.slice(0, MAX_ROWS));
</script>

<template>
  <Card class="shadow-none ring-border">
    <CardHeader>
      <CardTitle class="text-lg leading-7">태그별 진행</CardTitle>
      <CardDescription> 카드가 많은 태그 순서입니다. 누르면 보드에서 그 태그의 카드만 봅니다. </CardDescription>
    </CardHeader>
    <CardContent>
      <p v-if="shown.length === 0" class="py-8 text-center text-sm text-muted-foreground">태그를 단 카드가 없어요.</p>
      <ul v-else class="grid gap-x-6 gap-y-1 sm:grid-cols-2">
        <li v-for="row in shown" :key="row.tag" class="min-w-0">
          <NuxtLink
            :to="{ path: '/board', query: { tag: row.tag } }"
            class="-mx-2 block space-y-1.5 rounded-md hover-row px-2 py-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span class="flex items-center justify-between gap-2">
              <span class="truncate text-sm font-medium">{{ row.tag }}</span>
              <span class="shrink-0 text-xs text-muted-foreground tabular-nums">
                {{ row.total }}개 중 {{ row.done }}개 완료
              </span>
            </span>
            <Progress
              :model-value="Math.round((row.done / row.total) * 100)"
              class="h-2 *:data-[slot=progress-indicator]:bg-status-done"
              :aria-label="`${row.tag} 완료 비율`"
            />
          </NuxtLink>
        </li>
      </ul>
      <p v-if="rows.length > shown.length" class="mt-3 text-xs text-muted-foreground">
        외 태그 {{ rows.length - shown.length }}개
      </p>
    </CardContent>
  </Card>
</template>
