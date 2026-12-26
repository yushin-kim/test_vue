<script setup lang="ts">
import DeleteConfirmDemo from "@/features/learn/dialog/DeleteConfirmDemo.vue";
import RenameDialogDemo from "@/features/learn/dialog/RenameDialogDemo.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

const goals = [
  "`v-model:open`으로 대화상자를 코드에서 열고 닫기",
  "일반 대화상자(`Dialog`)와 확인 대화상자(`AlertDialog`)를 언제 쓰는지",
  "`toast()`로 결과 알리기, 되돌리기 버튼 달기",
];
const files = ["app/features/learn/dialog/RenameDialogDemo.vue", "app/features/learn/dialog/DeleteConfirmDemo.vue"];
const tryThis = [
  "이름을 비운 채 저장하면 입력창 아래에 오류 문구를 보여 주세요. (입력 폼 레슨 참고)",
  "저장 토스트를 `toast.success` 대신 `toast.info`로 바꿔 보세요.",
  "대화상자 안에서 Tab과 Esc 키가 어떻게 동작하는지 확인해 보세요. (포커스가 안에 갇힘)",
];
</script>

<template>
  <LessonShell slug="dialog" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample title="예제 1. 입력 대화상자" description="저장하면 대화상자가 닫히고 토스트가 뜹니다.">
      <RenameDialogDemo />
    </LessonExample>
    <LessonExample title="예제 2. 삭제 확인" description="삭제 후 토스트의 ‘되돌리기’를 눌러 보세요.">
      <DeleteConfirmDemo />
    </LessonExample>
  </LessonShell>
</template>
