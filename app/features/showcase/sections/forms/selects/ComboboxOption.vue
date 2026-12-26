<script setup lang="ts">
import { CheckIcon } from "@lucide/vue";

import { ComboboxItem, ComboboxItemIndicator } from "@/components/ui/combobox";

/** 글자 + 선택 표시(체크)로 된 Combobox 항목. */
const props = defineProps<{ value: string }>();
</script>

<template>
  <ComboboxItem :value="props.value">
    {{ props.value }}
    <ComboboxItemIndicator>
      <CheckIcon class="pointer-events-none" />
    </ComboboxItemIndicator>
  </ComboboxItem>
</template>
