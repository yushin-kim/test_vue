<script setup lang="ts">
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import AutoSaveDemo from "@/features/learn/ref/AutoSaveDemo.vue";
import FocusScrollDemo from "@/features/learn/ref/FocusScrollDemo.vue";

const goals = [
  "`useTemplateRef`로 실제 화면 요소를 잡아 포커스를 주거나 스크롤하기",
  "화면에 보일 필요가 없는 값은 `ref`가 아닌 일반 변수로 기억하기",
  "템플릿 ref는 화면에 그려지기 전에는 `null`이므로 이벤트 핸들러나 `onMounted`에서 쓴다는 규칙",
];
const files = ["app/features/learn/ref/FocusScrollDemo.vue", "app/features/learn/ref/AutoSaveDemo.vue"];
const tryThis = [
  "‘첫 줄로’ 버튼을 만들어 목록 맨 위로 스크롤해 보세요.",
  '`scrollIntoView`에 `behavior: "smooth"`를 넣어 부드럽게 움직이게 해 보세요.',
  "줄을 추가한 뒤 바로 `scrollToLast()`를 불러 보세요. 새 줄이 아직 화면에 없어서 한 줄 모자랍니다. 앞에 `await nextTick()`을 넣으면 어떻게 되나요?",
  "예제 2에서 watch 안의 `clearTimeout(timer)`를 지우면 저장 횟수가 어떻게 늘어나는지 보세요.",
];
const rows = [
  { kind: "ref()", redraw: "네", use: "화면에 보이는 값" },
  { kind: "useTemplateRef()", redraw: "아니요 (Vue가 채워 줌)", use: "DOM 요소, 자식 컴포넌트" },
  { kind: "일반 변수 (let)", redraw: "아니요", use: "타이머 번호처럼 화면에 안 보이는 값" },
];
</script>

<template>
  <LessonShell slug="ref" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample title="예제 1. 포커스와 스크롤" description="추가한 뒤에도 커서가 입력칸에 남습니다.">
      <FocusScrollDemo />
    </LessonExample>
    <LessonExample
      title="예제 2. 입력이 멈추면 저장"
      description="글자마다 저장하지 않고, 1초 동안 입력이 없을 때 한 번만 저장합니다. (연습용이라 실제로 저장하지는 않습니다)"
    >
      <AutoSaveDemo />
    </LessonExample>
    <LessonExample
      title="정리. ref, 템플릿 ref, 변수 비교"
      description="셋 다 화면이 다시 그려져도 값이 남습니다. `<script setup>`이 컴포넌트마다 한 번만 실행되기 때문입니다."
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>종류</TableHead>
            <TableHead>바꾸면 다시 그리나</TableHead>
            <TableHead>쓰는 곳</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="r in rows" :key="r.kind">
            <TableCell class="font-medium">{{ r.kind }}</TableCell>
            <TableCell>{{ r.redraw }}</TableCell>
            <TableCell class="whitespace-normal">{{ r.use }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </LessonExample>
  </LessonShell>
</template>
