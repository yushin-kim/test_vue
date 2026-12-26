<script setup lang="ts">
import { computed, ref } from "vue";
import type { DateValue } from "@internationalized/date";
import { CalendarIcon, XIcon } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

import { BASE_DATE, formatKoreanDate, LOCALE } from "../data";

/** Popover + Calendar + Button 으로 만든 마감일 선택기. 카드 추가 폼에서도 재사용한다. */
const props = withDefaults(defineProps<{ id?: string; invalid?: boolean; disabled?: boolean; clearable?: boolean }>(), {
  id: undefined,
  clearable: true,
});
const date = defineModel<DateValue>();

const open = ref(false);
const showClear = computed(() => props.clearable && !!date.value);

function handleSelect(value: DateValue | undefined) {
  date.value = value;
  open.value = false;
}
</script>

<template>
  <Popover v-model:open="open">
    <ButtonGroup>
      <PopoverTrigger as-child>
        <!-- 지우기 버튼이 없으면 Field 안에서 다른 입력창처럼 폭을 꽉 채운다 -->
        <Button
          :id="props.id"
          variant="outline"
          :disabled="props.disabled"
          :aria-invalid="props.invalid || undefined"
          :class="
            cn(
              'w-48 justify-start font-normal',
              !showClear && 'in-data-[slot=field]:w-full',
              !date && 'text-muted-foreground',
            )
          "
        >
          <CalendarIcon data-icon="inline-start" />
          {{ date ? formatKoreanDate(date) : "마감일 선택" }}
        </Button>
      </PopoverTrigger>
      <Button
        v-if="showClear"
        type="button"
        variant="outline"
        size="icon"
        aria-label="마감일 지우기"
        :disabled="props.disabled"
        @click="date = undefined"
      >
        <XIcon />
      </Button>
    </ButtonGroup>
    <PopoverContent class="w-auto p-0" align="start">
      <Calendar
        :model-value="date"
        :default-placeholder="date ?? BASE_DATE"
        :locale="LOCALE"
        @update:model-value="handleSelect"
      />
    </PopoverContent>
  </Popover>
</template>
