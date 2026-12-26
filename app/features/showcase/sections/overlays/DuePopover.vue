<script setup lang="ts">
import { CalendarIcon } from "@lucide/vue";
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

const DUE_PRESETS = [
  { label: "오늘", value: "12월 5일 (토)" },
  { label: "내일", value: "12월 6일 (일)" },
  { label: "다음 주 월요일", value: "12월 7일 (월)" },
];

const open = ref(false);
const due = ref<string | null>(null);

function selectDue(value: string | null) {
  due.value = value;
  open.value = false;
}
</script>

<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <Button variant="outline" size="lg">
        <CalendarIcon />
        {{ due ?? "마감일 설정" }}
      </Button>
    </PopoverTrigger>
    <PopoverContent align="start" class="w-64">
      <PopoverHeader>
        <PopoverTitle>마감일</PopoverTitle>
        <PopoverDescription>자주 쓰는 날짜를 바로 고르세요.</PopoverDescription>
      </PopoverHeader>
      <div class="grid gap-1">
        <Button
          v-for="preset in DUE_PRESETS"
          :key="preset.label"
          variant="ghost"
          size="lg"
          class="justify-between"
          @click="selectDue(preset.value)"
        >
          {{ preset.label }}
          <span class="text-xs text-muted-foreground">{{ preset.value }}</span>
        </Button>
      </div>
      <Button v-if="due" variant="ghost" size="lg" class="text-muted-foreground" @click="selectDue(null)">
        마감일 지우기
      </Button>
    </PopoverContent>
  </Popover>
</template>
