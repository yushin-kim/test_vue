<script setup lang="ts">
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Code from "@/features/learn/Code.vue";
import CronCaller from "@/features/learn/cron-api/CronCaller.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

const goals = [
  "서버 바깥의 스케줄러가 주소를 불러 작업을 실행하게 만들기",
  "아무나 실행하지 못하게 비밀 값(`CRON_SECRET`)을 확인하고, 설정이 없으면 닫아 두기",
  "서버 안 스케줄러, 외부 cron, 작업 큐 중에서 상황에 맞게 고르기",
];
const files = [
  "server/api/cron/[name].get.ts",
  "server/features/jobs/runner.ts",
  "server/api/learn/cron-status.get.ts",
  "app/features/learn/cron-api/CronCaller.vue",
];
const tryThis = [
  "비밀 값을 틀리게 보내 401을, 맞게 보내 200을 받아 보세요. ‘작업 관리 화면’ 레슨의 기록에 ‘외부 cron’으로 남습니다.",
  "`.env`에 `JOB_SCHEDULER=off`를 넣고 서버를 다시 켜 보세요. 외부 cron만 쓰는 상태가 됩니다. 확인한 뒤에는 지워 주세요.",
  "Windows ‘작업 스케줄러’에 예제 3의 PowerShell 명령을 등록해 10분마다 실행되게 해 보세요.",
];
const statuses = [
  { code: "200", meaning: "실행하고 성공함" },
  { code: "401", meaning: "비밀 값이 없거나 틀림" },
  { code: "404", meaning: "없는 작업 이름" },
  { code: "409", meaning: "같은 작업이 이미 실행 중" },
  { code: "500", meaning: "실행했지만 작업이 실패함" },
  { code: "503", meaning: "서버에 CRON_SECRET이 없음" },
];
const choices = [
  {
    kind: "서버 안 스케줄러 (앞 레슨)",
    good: "설치할 것이 없고 몇 초 단위도 가능",
    bad: "서버가 항상 켜져 있어야 함",
    when: "내 PC, VPS, Docker",
  },
  {
    kind: "외부 cron + API (이 레슨)",
    good: "서버가 잠들어 있어도 깨워서 실행",
    bad: "비밀 값 관리, 보통 1분 이상 간격",
    when: "Vercel 같은 서버리스",
  },
  {
    kind: "작업 큐 (BullMQ, pg-boss 등)",
    good: "재시도, 순서, 동시 실행 수 관리",
    bad: "따로 배우고 운영할 것이 늘어남",
    when: "메일 발송처럼 양이 많은 일",
  },
];

const makeSecret = `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`;
const powershell = `$secret = "여기에 CRON_SECRET 값"
Invoke-RestMethod ${useRequestURL().origin}/api/cron/memo-stats -Headers @{ Authorization = "Bearer $secret" }`;
const vercelJson = `{
  "crons": [
    { "path": "/api/cron/memo-stats", "schedule": "0 0 * * *" }
  ]
}`;

const { data: status } = useFetch("/api/learn/cron-status", { lazy: true });
</script>

<template>
  <LessonShell slug="cron-api" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample title="예제 1. 비밀 값 준비하기">
      <div class="space-y-4">
        <Skeleton v-if="!status" class="h-6 w-64" />
        <div v-else class="space-y-3 text-sm">
          <p class="flex items-center gap-2">
            지금 서버의 CRON_SECRET
            <Badge variant="outline" :class="status.ready ? 'text-status-done' : 'text-due-soon'">
              {{ status.ready ? "설정됨" : "설정 안 됨" }}
            </Badge>
          </p>
          <p v-if="!status.ready" class="text-muted-foreground">
            아직은 어떤 요청을 보내도 503이 나옵니다. 아래 명령으로 만든 값을 <Code>.env</Code>에
            <Code>CRON_SECRET=만든값</Code>으로 추가하고 개발 서버를 다시 켜세요.
          </p>
        </div>
        <pre class="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">{{ makeSecret }}</pre>
      </div>
    </LessonExample>

    <LessonExample
      title="예제 2. 외부 스케줄러인 척 불러 보기"
      description="GET /api/cron/{작업 이름} 주소에 Authorization 헤더를 붙여 보냅니다."
    >
      <div class="space-y-6">
        <CronCaller v-if="status" :jobs="status.jobs" />
        <Skeleton v-else class="h-52 w-full" />
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead class="w-24">상태 코드</TableHead>
              <TableHead>뜻</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="s in statuses" :key="s.code">
              <TableCell class="font-mono text-xs">{{ s.code }}</TableCell>
              <TableCell>{{ s.meaning }}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </LessonExample>

    <LessonExample title="예제 3. 실제로 등록하는 방법">
      <div class="space-y-4">
        <div class="space-y-2">
          <p class="text-sm">PowerShell에서 한 번 실행하기 (Windows 작업 스케줄러에 등록할 명령)</p>
          <pre class="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">{{ powershell }}</pre>
        </div>
        <div class="space-y-2">
          <p class="text-sm">
            Vercel에 배포했다면 <Code>vercel.json</Code>에 적기. 환경 변수에 CRON_SECRET을 넣어 두면 Vercel이 헤더를
            자동으로 붙입니다. 시각은 UTC라서 아래 예는 한국 시간 매일 오전 9시입니다.
          </p>
          <pre class="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">{{ vercelJson }}</pre>
        </div>
      </div>
    </LessonExample>

    <LessonExample title="정리. 어떤 방법을 고를까요?">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>방법</TableHead>
            <TableHead>좋은 점</TableHead>
            <TableHead>아쉬운 점</TableHead>
            <TableHead>어울리는 곳</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="c in choices" :key="c.kind">
            <TableCell class="font-medium whitespace-normal">{{ c.kind }}</TableCell>
            <TableCell class="whitespace-normal">{{ c.good }}</TableCell>
            <TableCell class="whitespace-normal">{{ c.bad }}</TableCell>
            <TableCell class="whitespace-normal">{{ c.when }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </LessonExample>
  </LessonShell>
</template>
