<script setup lang="ts">
import DemoRow from "@/features/showcase/DemoRow.vue";

import CardActionsDropdown from "./CardActionsDropdown.vue";
import UserDropdown from "./UserDropdown.vue";
import ViewOptionsDropdown from "./ViewOptionsDropdown.vue";
</script>

<template>
  <DemoRow label="카드 동작: 라벨, 그룹, 단축키, 하위 메뉴(라디오), 비활성, 삭제(destructive)">
    <CardActionsDropdown />
  </DemoRow>
  <DemoRow label="보기 옵션: 체크박스 항목 + 라디오 그룹">
    <ViewOptionsDropdown />
  </DemoRow>
  <DemoRow label='사용자 메뉴 (align="end")'>
    <UserDropdown />
  </DemoRow>
</template>
