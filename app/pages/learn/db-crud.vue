<script setup lang="ts">
import MemoManager from "@/features/learn/db-crud/MemoManager.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

const goals = [
  "읽기는 `useFetch`, 바꾸기는 `$fetch`로 나눠 쓰는 이유 (화면을 열 때 읽는 것과 버튼을 눌렀을 때 보내는 것)",
  "저장한 뒤 `refresh()`로 목록을 다시 읽어 화면을 DB와 맞추기",
  "Zod로 서버에서 입력을 검사하고, 서버가 보낸 오류 문구를 화면에 보여 주기",
];
const files = [
  "app/features/learn/db-crud/MemoManager.vue",
  "app/features/learn/db-crud/AddMemoForm.vue",
  "app/features/learn/db-crud/MemoRow.vue",
  "shared/memos/schema.ts",
  "server/api/memos/index.post.ts",
  "server/features/memos/queries.ts",
];
const tryThis = [
  "빈 제목으로 추가해 보고, 오류 문구가 어디서(schema.ts) 오는지 찾아보세요.",
  "개발자 도구 Network 탭을 열고 메모를 추가해 보세요. `POST` 다음에 `GET`이 한 번 더 나가는 이유는 무엇일까요?",
  "`shared/` 폴더의 `createMemoSchema`를 화면에서도 불러와, 서버에 보내기 전에 빈 제목을 걸러 보세요. 서버 검사는 왜 그대로 두어야 할까요?",
  "체크박스를 누르자마자 바뀌어 보이도록 ‘즉시 반응과 되돌리기’ 레슨의 방법을 적용해 보세요.",
];
</script>

<template>
  <LessonShell slug="db-crud" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제. 메모 관리 (Create · Read · Update · Delete)"
      description="모든 변경이 PostgreSQL에 저장됩니다. 새로고침해도 그대로 남아 있고, test-react에서도 같은 메모가 보입니다."
    >
      <MemoManager />
    </LessonExample>
  </LessonShell>
</template>
