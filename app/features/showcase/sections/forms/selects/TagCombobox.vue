<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import { XIcon } from "@lucide/vue";
import { ComboboxInput, useFilter } from "reka-ui";

import { Button } from "@/components/ui/button";
import { Combobox, ComboboxAnchor, ComboboxEmpty, ComboboxList, ComboboxViewport } from "@/components/ui/combobox";

import { TAGS } from "../data";
import ComboboxOption from "./ComboboxOption.vue";

/** 여러 태그를 칩으로 고르는 Combobox. 카드 추가 폼에서도 재사용한다. */
const props = defineProps<{ id?: string; invalid?: boolean }>();
const tags = defineModel<string[]>({ default: () => ["시험", "복습"] });

// 고른 뒤에 검색어를 비우려고 검색어와 거르기를 직접 관리한다 (Combobox에는 ignore-filter를 준다)
const search = ref("");
const { contains } = useFilter({ sensitivity: "base" });
const filteredTags = computed(() => TAGS.filter((tag) => contains(tag, search.value)));

const CHIPS = "[data-slot=combobox-chips]";
const CHIP = "[data-slot=combobox-chip]";

function removeTag(tag: string) {
  tags.value = tags.value.filter((t) => t !== tag);
}

/** 칩의 지우기 버튼: 지운 뒤 입력창으로 돌아간다. */
function handleRemoveClick(event: MouseEvent, tag: string) {
  const input = (event.currentTarget as HTMLElement).closest(CHIPS)?.querySelector("input");
  removeTag(tag);
  input?.focus();
}

/** 입력창 맨 앞에서 ← 는 마지막 칩으로 이동, 빈 입력창에서 Backspace는 마지막 칩을 지운다. */
function handleInputKeydown(event: KeyboardEvent) {
  const input = event.currentTarget as HTMLInputElement;
  const lastTag = tags.value.at(-1);
  if (event.isComposing || lastTag === undefined) return;

  if (event.key === "Backspace" && input.value === "") {
    removeTag(lastTag);
  } else if (event.key === "ArrowLeft" && input.selectionStart === 0 && input.selectionEnd === 0) {
    event.preventDefault();
    const chips = input.closest(CHIPS)?.querySelectorAll<HTMLElement>(CHIP);
    chips?.[chips.length - 1]?.focus();
  }
}

/** 칩에 포커스가 있을 때: ← → 로 이동하고 Backspace / Delete로 지운다. */
async function handleChipKeydown(event: KeyboardEvent, index: number) {
  const container = (event.currentTarget as HTMLElement).closest(CHIPS);
  let next: number;
  if (event.key === "ArrowLeft") {
    next = Math.max(index - 1, 0);
  } else if (event.key === "ArrowRight") {
    next = index + 1;
  } else if (event.key === "Backspace" || event.key === "Delete") {
    tags.value = tags.value.filter((_, i) => i !== index);
    next = index;
  } else {
    return;
  }
  event.preventDefault();
  await nextTick();
  // 마지막 칩을 지나면 입력창으로 나간다
  const chip = container?.querySelectorAll<HTMLElement>(CHIP)[next];
  (chip ?? container?.querySelector("input"))?.focus();
}
</script>

<template>
  <Combobox v-model="tags" multiple ignore-filter open-on-click @update:model-value="search = ''">
    <ComboboxAnchor
      data-slot="combobox-chips"
      class="flex min-h-8 w-full flex-wrap items-center gap-1 rounded-lg border border-input bg-transparent bg-clip-padding px-2.5 py-1 text-sm transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 has-data-[slot=combobox-chip]:px-1 dark:bg-input/30 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40"
    >
      <div
        v-for="(tag, i) in tags"
        :key="tag"
        data-slot="combobox-chip"
        tabindex="-1"
        class="flex h-[calc(--spacing(5.25))] w-fit items-center justify-center gap-1 rounded-sm bg-muted pl-1.5 text-xs font-medium whitespace-nowrap text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50 has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50"
        @keydown.self="handleChipKeydown($event, i)"
      >
        {{ tag }}
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          tabindex="-1"
          :aria-label="`${tag} 태그 빼기`"
          class="-ml-1 opacity-50 hover:opacity-100"
          @click="handleRemoveClick($event, tag)"
        >
          <XIcon class="pointer-events-none" />
        </Button>
      </div>
      <ComboboxInput
        :id="props.id"
        v-model="search"
        data-slot="combobox-chip-input"
        :placeholder="tags.length ? '' : '태그 검색'"
        :aria-invalid="props.invalid || undefined"
        class="min-w-16 flex-1 outline-none"
        @keydown="handleInputKeydown"
      />
    </ComboboxAnchor>
    <ComboboxList align="start" :side-offset="6">
      <ComboboxEmpty>맞는 태그가 없어요.</ComboboxEmpty>
      <ComboboxViewport>
        <ComboboxOption v-for="tag in filteredTags" :key="tag" :value="tag" />
      </ComboboxViewport>
    </ComboboxList>
  </Combobox>
</template>
