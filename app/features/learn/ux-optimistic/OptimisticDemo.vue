<script setup lang="ts">
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import OptimisticCheckbox from "./OptimisticCheckbox.vue";
import WaitingCheckbox from "./WaitingCheckbox.vue";

const shouldFail = ref(false);
</script>

<template>
  <div class="space-y-4">
    <div class="flex h-9 items-center gap-2">
      <Switch id="should-fail" v-model="shouldFail" />
      <Label for="should-fail">서버 저장 실패하게 하기</Label>
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
      <div class="space-y-1 rounded-lg border p-4">
        <p class="text-xs text-muted-foreground">서버를 기다린 뒤 바꾸기</p>
        <WaitingCheckbox :should-fail="shouldFail" />
      </div>
      <div class="space-y-1 rounded-lg border p-4">
        <p class="text-xs text-muted-foreground">먼저 바꾸고 나중에 확인하기</p>
        <OptimisticCheckbox :should-fail="shouldFail" />
      </div>
    </div>
  </div>
</template>
