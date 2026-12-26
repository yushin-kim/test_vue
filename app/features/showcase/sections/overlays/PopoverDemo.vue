<script setup lang="ts">
import DemoRow from "@/features/showcase/DemoRow.vue";

import DuePopover from "./DuePopover.vue";
import TagPopover from "./TagPopover.vue";
</script>

<template>
  <DemoRow label="빠른 선택 (선택하면 닫힘)">
    <DuePopover />
  </DemoRow>
  <DemoRow label="입력 폼 + 검증">
    <TagPopover />
  </DemoRow>
</template>
