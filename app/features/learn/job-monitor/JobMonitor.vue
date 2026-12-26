<script setup lang="ts">
import type { JobsOverview } from "#shared/jobs/types";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { runDuration, timeAgo, triggerLabels } from "@/features/jobs/format";
import JobsError from "@/features/jobs/JobsError.vue";
import RunStatus from "@/features/jobs/RunStatus.vue";

import JobRow from "./JobRow.vue";

const { data, error, refresh } = usePolling<JobsOverview>("/api/jobs", 3000);

const titleOf = (name: string) => data.value?.jobs.find((job) => job.name === name)?.title ?? name;
</script>

<template>
  <div class="space-y-6">
    <JobsError v-if="error" :message="error" />
    <div v-if="!data && !error" role="status" aria-label="작업 목록 불러오는 중" class="space-y-2">
      <Skeleton v-for="i in 4" :key="i" class="h-28 w-full" />
    </div>

    <template v-if="data">
      <p v-if="!data.scheduler.running" class="rounded-lg bg-muted px-3 py-2 text-sm">
        스케줄러가 꺼져 있어서 자동으로 실행되지 않아요. ‘지금 실행’은 쓸 수 있습니다.
      </p>

      <ul class="divide-y rounded-lg border">
        <JobRow v-for="job in data.jobs" :key="job.name" :job="job" :now="data.now" :refresh="refresh" />
      </ul>

      <section aria-labelledby="recent-runs" class="space-y-2">
        <h4 id="recent-runs" class="text-sm font-semibold">최근 실행 기록</h4>
        <p
          v-if="data.runs.length === 0"
          class="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground"
        >
          아직 실행 기록이 없어요. ‘지금 실행’을 눌러 보세요.
        </p>
        <Table v-else>
          <TableHeader>
            <TableRow>
              <TableHead class="w-24">상태</TableHead>
              <TableHead>작업</TableHead>
              <TableHead>결과</TableHead>
              <TableHead class="hidden sm:table-cell">실행한 곳</TableHead>
              <TableHead class="hidden text-right sm:table-cell">걸린 시간</TableHead>
              <TableHead class="text-right">시작</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="run in data.runs" :key="run.id">
              <TableCell><RunStatus :status="run.status" /></TableCell>
              <TableCell>{{ titleOf(run.jobName) }}</TableCell>
              <TableCell class="max-w-64 truncate text-muted-foreground" :title="run.message ?? undefined">
                {{ run.message }}
              </TableCell>
              <TableCell class="hidden sm:table-cell">{{ triggerLabels[run.trigger] }}</TableCell>
              <TableCell class="hidden text-right tabular-nums sm:table-cell">{{ runDuration(run) }}</TableCell>
              <TableCell class="text-right text-muted-foreground tabular-nums">
                {{ timeAgo(run.startedAt, data.now) }}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </section>
    </template>
  </div>
</template>
