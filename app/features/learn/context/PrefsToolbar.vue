<script setup lang="ts">
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";

import { useStudyPrefs } from "./study-prefs";

/** 설정을 바꾸는 컴포넌트 */
const { unit, showDone } = useStudyPrefs();
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <NativeSelect v-model="unit" aria-label="시간 단위">
      <NativeSelectOption value="minutes">분으로 보기</NativeSelectOption>
      <NativeSelectOption value="hours">시간으로 보기</NativeSelectOption>
    </NativeSelect>
    <div class="flex h-9 items-center gap-2">
      <Switch id="show-done" v-model="showDone" />
      <Label for="show-done">끝낸 것도 보기</Label>
    </div>
  </div>
</template>
