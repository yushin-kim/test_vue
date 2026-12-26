<script setup lang="ts">
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import SchedulerHeartbeat from "@/features/learn/scheduler/SchedulerHeartbeat.vue";

const goals = [
  "서버가 켜질 때 한 번 실행되는 Nitro 플러그인(`server/plugins/scheduler.ts`)에서 백그라운드 작업 시작하기",
  "요청이 없어도 서버가 스스로 일하게 만들기: 5초마다 확인하고, 때가 된 작업만 실행",
  "주기 작업에서 생기는 문제(중복 실행, 겹침, 실패, 재시작)를 DB로 막는 방법",
];
const files = [
  "server/plugins/scheduler.ts",
  "server/features/jobs/scheduler.ts",
  "server/features/jobs/runner.ts",
  "server/features/jobs/definitions.ts",
  "server/features/jobs/queries.ts",
];
const tryThis = [
  "`definitions.ts`에 ‘끝낸 메모 비율(%)’을 계산하는 작업을 추가하고 개발 서버를 다시 켜 보세요.",
  "개발 서버를 껐다가 1분 뒤에 켜 보세요. 밀린 작업은 몇 번 실행되나요? 밀린 횟수만큼 실행되지 않는 이유도 생각해 보세요.",
  "test-react 서버도 함께 켜 보세요. 두 서버가 같은 DB를 보므로, 작업마다 둘 중 한 서버만 맡아서 실행합니다.",
  "개발 서버 터미널에서 `[jobs]`로 시작하는 줄을 찾아보세요. 스케줄러의 `console.log`는 브라우저가 아니라 서버에 찍힙니다.",
];
const flow = `npm run dev (서버 켜짐)
 └─ plugins/scheduler.ts                서버마다 한 번
     └─ scheduler.ts    startScheduler()
         └─ 5초마다 tick()
             1. claimDueJobs()   next_run_at이 지난 작업을 맡고, 다음 시각을 예약
             2. runJob()         실행 시작 기록 → 작업 실행 → 성공/실패 기록
             3. 5초 뒤에 다시`;
const problems = [
  {
    problem: "서버를 다시 켜면 일정이 사라진다",
    answer: "다음 실행 시각(next_run_at)을 메모리가 아닌 DB에 둔다",
    where: "db/schema.ts",
  },
  {
    problem: "서버가 두 대면 같은 작업이 두 번 돈다",
    answer: "UPDATE 한 문장으로 맡아서 한 대만 가져간다",
    where: "queries.ts claimDueJobs",
  },
  {
    problem: "앞 실행이 안 끝났는데 또 시작한다",
    answer: "‘실행 중’ 기록은 작업마다 하나만 있도록 유니크 인덱스를 건다",
    where: "queries.ts startRun",
  },
  {
    problem: "작업 하나가 실패해 서버가 멈춘다",
    answer: "오류를 잡아 실패 기록으로 남기고 다음 차례를 기다린다",
    where: "runner.ts",
  },
  {
    problem: "실행 중에 서버가 꺼져 ‘실행 중’이 남는다",
    answer: "2분이 지난 ‘실행 중’은 실패로 바꾼다",
    where: "queries.ts failStaleRuns",
  },
  {
    problem: "실행 기록이 끝없이 쌓인다",
    answer: "오래된 기록을 지우는 작업도 주기 작업으로 만든다",
    where: "definitions.ts cleanup-runs",
  },
];
</script>

<template>
  <LessonShell slug="scheduler" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample title="예제 1. 서버가 혼자 일하는 순서">
      <pre class="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">{{ flow }}</pre>
    </LessonExample>
    <LessonExample
      title="예제 2. 지금 돌고 있는 스케줄러"
      description="이 페이지를 닫아도 서버는 계속 일합니다. 닫았다가 다시 열어 확인한 횟수를 비교해 보세요."
    >
      <SchedulerHeartbeat />
    </LessonExample>
    <LessonExample
      title="정리. 이런 문제를 이렇게 막았습니다"
      description="setInterval 한 줄로도 시작할 수 있지만, 실제로 쓰려면 아래 문제를 만나게 됩니다."
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>문제</TableHead>
            <TableHead>해결</TableHead>
            <TableHead class="hidden sm:table-cell">코드</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="p in problems" :key="p.problem">
            <TableCell class="whitespace-normal">{{ p.problem }}</TableCell>
            <TableCell class="whitespace-normal">{{ p.answer }}</TableCell>
            <TableCell class="hidden font-mono text-xs text-muted-foreground sm:table-cell">{{ p.where }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </LessonExample>
  </LessonShell>
</template>
