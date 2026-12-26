<script setup lang="ts">
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import ApiConsole from "@/features/learn/rest-api/ApiConsole.vue";
import FetchMemoDemo from "@/features/learn/rest-api/FetchMemoDemo.vue";

const goals = [
  "`server/api/` 폴더의 파일 이름으로 주소와 메서드를 정해 REST API 만들기 (`[id].patch.ts` → `PATCH /api/memos/{id}`)",
  "자원(메모)은 주소로, 동작은 HTTP 메서드로, 결과는 상태 코드(200, 201, 204, 400, 404)로 표현하기",
  "브라우저에서 `fetch`로 API를 부르고 응답을 상태에 담아 화면 갱신하기",
];
const files = [
  "server/api/memos/index.get.ts",
  "server/api/memos/index.post.ts",
  "server/api/memos/[id].patch.ts",
  "app/features/learn/rest-api/FetchMemoDemo.vue",
  "app/features/learn/rest-api/ApiConsole.vue",
];
const tryThis = [
  "브라우저 주소창에 `localhost:3001/api/memos`를 바로 입력해 JSON을 확인해 보세요. (GET 요청)",
  "`GET /api/memos?done=true`처럼 완료한 메모만 돌려주게 만들어 보세요. (`getQuery(event)`)",
  "앞 레슨(DB CRUD)의 `useFetch`·`$fetch`와 비교해 보세요. 이 레슨에서 직접 쓴 코드 중 무엇이 사라졌나요?",
  "test-react를 함께 켜고 `localhost:3000/api/memos`와 응답을 비교해 보세요. 만든 도구가 달라도 API의 모양은 같습니다.",
];
const endpoints = [
  { method: "GET", path: "/api/memos", desc: "목록", ok: "200 + 메모 배열" },
  { method: "POST", path: "/api/memos", desc: "추가", ok: "201 + 새 메모" },
  { method: "GET", path: "/api/memos/{id}", desc: "한 개 조회", ok: "200 / 없으면 404" },
  { method: "PATCH", path: "/api/memos/{id}", desc: "일부 수정", ok: "200 / 400 / 404" },
  { method: "DELETE", path: "/api/memos/{id}", desc: "삭제", ok: "204 (본문 없음) / 404" },
];
</script>

<template>
  <LessonShell slug="rest-api" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="API 목록"
      description="Spring의 @RestController에 해당합니다. Nuxt에서는 주소와 메서드마다 파일을 하나씩 만듭니다."
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead class="w-24">메서드</TableHead>
            <TableHead>주소</TableHead>
            <TableHead>하는 일</TableHead>
            <TableHead class="hidden sm:table-cell">응답</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="e in endpoints" :key="`${e.method} ${e.path}`">
            <TableCell class="font-mono text-xs font-semibold">{{ e.method }}</TableCell>
            <TableCell class="font-mono text-xs">{{ e.path }}</TableCell>
            <TableCell>{{ e.desc }}</TableCell>
            <TableCell class="hidden text-muted-foreground sm:table-cell">{{ e.ok }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </LessonExample>

    <LessonExample
      title="예제 1. fetch로 만든 메모 목록"
      description="버튼을 누를 때마다 오른쪽에 실제로 보낸 HTTP 요청이 쌓입니다."
    >
      <FetchMemoDemo />
    </LessonExample>

    <LessonExample
      title="예제 2. 요청 직접 보내 보기"
      description="예시 버튼으로 요청을 채운 뒤 주소나 본문을 바꿔서 보내 보세요."
    >
      <ApiConsole />
    </LessonExample>
  </LessonShell>
</template>
