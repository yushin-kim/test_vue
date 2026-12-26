<script setup lang="ts">
import DemoRow from "@/features/showcase/DemoRow.vue";

import EditCardDialog from "./EditCardDialog.vue";
</script>

<template>
  <DemoRow label="카드 수정 폼 (제목을 비우고 저장하면 검증 오류)">
    <EditCardDialog trigger-label="카드 수정" />
  </DemoRow>
  <DemoRow label="저장 실패 상태">
    <EditCardDialog trigger-label="카드 수정 (저장 실패)" fail-on-save />
  </DemoRow>
</template>
