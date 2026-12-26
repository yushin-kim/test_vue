<script setup lang="ts">
import type { JobsOverview } from "#shared/jobs/types";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { timeAgo, timeUntil } from "@/features/jobs/format";
import JobsError from "@/features/jobs/JobsError.vue";

/** 서버 안의 스케줄러가 지금 살아 있는지 2초마다 확인해서 보여 준다 */
const { data, error } = usePolling<JobsOverview>("/api/jobs", 2000);

const stats = computed(() => {
  if (!data.value?.scheduler.running) return [];
  const { scheduler, now } = data.value;
  return [
    { label: "켜진 때", value: timeAgo(scheduler.startedAt, now) },
    { label: "확인한 횟수", value: `${scheduler.ticks}번` },
    { label: "마지막 확인", value: scheduler.lastTickAt ? timeAgo(scheduler.lastTickAt, now) : "확인하는 중" },
  ];
});
</script>

<template>
  <div class="space-y-4">
    <JobsError v-if="error" :message="error" />
    <Skeleton v-if="!data && !error" class="h-52 w-full" />
    <template v-if="data">
      <div class="flex flex-wrap items-center gap-2 text-sm">
        <span class="font-medium">스케줄러</span>
        <Badge variant="outline" :class="data.scheduler.running ? 'text-status-done' : 'text-muted-foreground'">
          {{ data.scheduler.running ? "동작 중" : "꺼져 있음" }}
        </Badge>
        <span v-if="!data.scheduler.running" class="text-muted-foreground">
          서버 터미널의 [jobs] 문구를 확인하고 개발 서버를 다시 켜 보세요.
        </span>
      </div>
      <dl v-if="stats.length > 0" class="grid gap-3 sm:grid-cols-3">
        <div v-for="stat in stats" :key="stat.label" class="rounded-lg border p-3">
          <dt class="text-xs text-muted-foreground">{{ stat.label }}</dt>
          <dd class="text-lg font-semibold tabular-nums">{{ stat.value }}</dd>
        </div>
      </dl>
      <ul class="divide-y rounded-lg border">
        <li v-for="job in data.jobs" :key="job.name" class="flex items-center gap-3 px-3 py-2.5 text-sm">
          <span class="min-w-0 flex-1 truncate">{{ job.title }}</span>
          <span class="hidden min-w-0 truncate text-muted-foreground sm:block">{{ job.lastRun?.message }}</span>
          <span class="w-20 shrink-0 text-right text-muted-foreground tabular-nums">
            {{ job.enabled ? timeUntil(job.nextRunAt, data.now) : "꺼짐" }}
          </span>
        </li>
      </ul>
    </template>
  </div>
</template>
