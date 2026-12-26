<script setup lang="ts">
import Code from "@/features/learn/Code.vue";
import MemoTable from "@/features/learn/db-read/MemoTable.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

const goals = [
  "Drizzle 스키마(`server/db/schema.ts`)로 테이블 모양을 적고, 타입이 붙은 쿼리로 읽는 흐름",
  "DB는 `server/` 안에서만 읽고, 화면은 `useFetch`로 그 결과를 받는다는 것",
  "로딩, 오류, 빈 결과, 성공 네 가지 모습을 `useFetch`의 `data`와 `error`로 나누기",
];
const files = [
  "server/db/schema.ts",
  "server/db/index.ts",
  "server/features/memos/queries.ts",
  "server/api/memos/index.get.ts",
  "app/features/learn/db-read/MemoTable.vue",
];
const tryThis = [
  "`queries.ts`의 정렬을 `desc(memos.id)`에서 `asc(memos.id)`로 바꾸고 아래 SQL이 어떻게 바뀌는지 보세요.",
  "완료하지 않은 메모만 보이게 `.where(eq(memos.done, false))`를 붙여 보세요.",
  "이 페이지에서 ‘페이지 소스 보기’(Ctrl+U)로 메모 제목을 찾아보세요. 서버가 이미 채워서 보냈습니다.",
  "`npm run db:studio`를 실행해 브라우저에서 표를 직접 열어 보세요.",
];

const { data: query } = useFetch("/api/learn/memo-sql", { lazy: true });
</script>

<template>
  <LessonShell slug="db-read" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample title="예제 1. 데이터가 오는 길" description="이 페이지를 주소창으로 열 때 일어나는 일입니다.">
      <ol class="list-decimal space-y-1 pl-5 text-sm leading-6">
        <li>브라우저가 /learn/db-read 를 요청합니다.</li>
        <li>
          Nuxt 서버가 화면을 그리다가 <Code>useFetch("/api/memos")</Code>를 만나면 API 함수를 바로 부릅니다. (네트워크를
          거치지 않음)
        </li>
        <li>API의 <Code>listMemos()</Code>가 Drizzle을 통해 아래 SQL을 PostgreSQL에 보냅니다.</li>
        <li>결과로 완성한 HTML을 브라우저로 보냅니다. DB 코드와 비밀번호는 브라우저로 가지 않습니다.</li>
      </ol>
      <pre class="mt-4 min-h-10 overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">{{
        query?.sql
      }}</pre>
    </LessonExample>

    <LessonExample
      title="예제 2. memos 테이블"
      description="새로고침할 때마다 DB에서 다시 읽습니다. 다음 레슨에서 추가·수정·삭제해 보세요."
    >
      <MemoTable />
    </LessonExample>
  </LessonShell>
</template>
