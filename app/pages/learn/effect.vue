<script setup lang="ts">
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ConnectionDemo from "@/features/learn/effect/ConnectionDemo.vue";
import StopwatchDemo from "@/features/learn/effect/StopwatchDemo.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

const goals = [
  "`watch`는 타이머·연결처럼 Vue 바깥의 것을 상태에 맞출 때 쓴다는 것",
  "보고 있는 값이 바뀔 때 ‘정리 → 다시 실행’ 순서로 돈다는 것과 정리 함수(`onWatcherCleanup`)가 필요한 이유",
  "`watch`가 필요 없는 경우를 구별하기",
];
const files = [
  "app/features/learn/effect/StopwatchDemo.vue",
  "app/features/learn/effect/ChatRoom.vue",
  "app/features/learn/effect/ConnectionDemo.vue",
];
const tryThis = [
  "예제 1에서 `onWatcherCleanup(...)` 줄을 지우고 시작·멈추기를 여러 번 눌러 보세요. 숫자가 어떻게 되나요?",
  "`ChatRoom`의 `() => props.room`을 `props.room`으로 바꾸면 VS Code가 무엇을 알려 주는지 보세요.",
  "스톱워치를 켠 채 다른 레슨에 갔다가 돌아와 보세요. 페이지를 떠나면 컴포넌트가 사라지면서 정리 함수가 실행되고, 돌아오면 00:00부터 새로 시작합니다. 시간을 남기려면 상태를 어디에 두어야 할까요?",
];
const choices = [
  { want: "상태로 계산할 수 있는 값 (합계, 필터 결과)", how: "computed", watch: "아니요" },
  { want: "버튼을 눌렀을 때 할 일 (저장, 토스트)", how: "이벤트 핸들러(@click, @submit)", watch: "아니요" },
  { want: "화면을 열 때 DB 데이터 읽기", how: "useFetch", watch: "아니요" },
  { want: "값에 따라 켜고 끄는 타이머, 웹소켓", how: "watch + onWatcherCleanup", watch: "네" },
  { want: "화면에 있는 동안 계속 듣는 브라우저 이벤트", how: "onMounted + onUnmounted", watch: "아니요" },
];
</script>

<template>
  <LessonShell slug="effect" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample title="예제 1. 스톱워치" description="멈추면 정리 함수가 타이머를 없앱니다.">
      <StopwatchDemo />
    </LessonExample>
    <LessonExample
      title="예제 2. 연결하고 끊기"
      description="스위치와 방을 바꿔 보며 기록이 쌓이는 순서를 보세요. 방을 바꾸면 이전 방을 먼저 끊고 새 방에 연결합니다."
    >
      <ConnectionDemo />
    </LessonExample>
    <LessonExample title="정리. 이럴 때 watch가 필요한가요?">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>하려는 일</TableHead>
            <TableHead>방법</TableHead>
            <TableHead class="w-28">watch</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="c in choices" :key="c.want">
            <TableCell class="whitespace-normal">{{ c.want }}</TableCell>
            <TableCell class="whitespace-normal">{{ c.how }}</TableCell>
            <TableCell>{{ c.watch }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </LessonExample>
  </LessonShell>
</template>
