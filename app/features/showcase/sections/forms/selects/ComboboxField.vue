<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue";
import { ChevronDownIcon, XIcon } from "@lucide/vue";
import { ComboboxInput, injectComboboxRootContext } from "reka-ui";

import { ComboboxAnchor, ComboboxCancel, ComboboxTrigger } from "@/components/ui/combobox";
import { InputGroup, InputGroupAddon, InputGroupButton } from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

/**
 * 하나를 고르는 Combobox의 입력창 + 열기 버튼(또는 지우기 버튼). <Combobox> 바로 안에 둔다.
 * components/ui의 ComboboxInput은 목록 안에 넣는 검색창 모양(돋보기, 버튼 없음)이라 따로 만들었다.
 */
defineOptions({ inheritAttrs: false });

const props = defineProps<{ class?: HTMLAttributes["class"]; showClear?: boolean }>();

const combobox = injectComboboxRootContext();
const canClear = computed(() => props.showClear && combobox.modelValue.value != null);

/** 글자를 모두 지우면 선택도 함께 푼다. */
function handleInput(event: Event) {
  if ((event.target as HTMLInputElement).value === "") combobox.modelValue.value = null;
}
</script>

<template>
  <ComboboxAnchor as-child>
    <InputGroup :class="cn('w-auto', props.class)">
      <ComboboxInput
        data-slot="input-group-control"
        class="h-8 w-full min-w-0 flex-1 bg-transparent px-2.5 py-1 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm"
        v-bind="$attrs"
        @input="handleInput"
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton v-if="canClear" size="icon-xs" as-child>
          <ComboboxCancel aria-label="선택 지우기" @click="combobox.modelValue.value = null">
            <XIcon class="pointer-events-none" />
          </ComboboxCancel>
        </InputGroupButton>
        <InputGroupButton v-else size="icon-xs" as-child>
          <ComboboxTrigger tabindex="-1" aria-label="목록 열기">
            <ChevronDownIcon class="pointer-events-none size-4 text-muted-foreground" />
          </ComboboxTrigger>
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  </ComboboxAnchor>
</template>
