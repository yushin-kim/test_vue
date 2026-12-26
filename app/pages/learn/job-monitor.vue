<script setup lang="ts">
import JobMonitor from "@/features/learn/job-monitor/JobMonitor.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

const goals = [
  "백그라운드에서 일어난 일을 볼 수 있게 실행 기록을 남기고 화면으로 보여 주기",
  "`usePolling`으로 몇 초마다 새 상태를 읽기: 응답 뒤에 다음 요청 예약, 가려진 탭에서는 쉬기",
  "켜기·끄기, 주기 변경, 지금 실행을 API로 만들고 누르면 바로 반응하게 하기",
];
const files = [
  "app/features/learn/job-monitor/JobMonitor.vue",
  "app/features/learn/job-monitor/JobRow.vue",
  "app/composables/usePolling.ts",
  "server/api/jobs/index.get.ts",
  "server/api/jobs/[name]/index.patch.ts",
  "server/api/jobs/[name]/run.post.ts",
];
const tryThis = [
  "‘가끔 실패하는 작업’을 켜고 주기를 10초로 바꿔 보세요. 실패해도 다음 실행이 이어지나요? 다 본 뒤에는 꺼 두세요.",
  "3초 걸리는 작업에 ‘지금 실행’을 누르고, 끝나기 전에 다른 탭에서도 눌러 보세요.",
  "F12 → Network를 열고 다른 탭으로 갔다가 돌아와 보세요. 가려진 동안 /api/jobs 요청이 멈추나요?",
  "기록 표에 ‘실패만 보기’ 스위치를 추가해 보세요.",
];
</script>

<template>
  <LessonShell slug="job-monitor" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제. 작업 관리"
      description="3초마다 새 상태를 읽습니다. 버튼을 누르지 않아도 스케줄러가 실행한 기록이 저절로 쌓입니다."
    >
      <JobMonitor />
    </LessonExample>
    <LessonExample title="정리. 서버의 변화를 화면에 알리는 방법">
      <ul class="list-disc space-y-1 pl-5 text-sm leading-6">
        <li>폴링: 몇 초마다 다시 묻기. 가장 단순하고, 몇 초 늦어도 되는 관리 화면에 충분합니다.</li>
        <li>SSE(Server-Sent Events): 서버가 한 방향으로 계속 보내기. 진행률이나 알림에 어울립니다.</li>
        <li>웹소켓: 양쪽이 수시로 주고받기. 채팅이나 함께 편집하는 화면에 씁니다.</li>
      </ul>
    </LessonExample>
  </LessonShell>
</template>
