<script setup lang="ts">
import { Search, X } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/** 필터 바: 적용된 필터는 지울 수 있는 배지로 보여 준다 (DESIGN.md Components) */
defineProps<{ tags: string[] }>();
const q = defineModel<string>("q", { required: true });
const tag = defineModel<string>("tag", { required: true });

const ALL = "__all__"; // Select는 빈 문자열을 값으로 쓸 수 없다

const badges = computed(() => [
  ...(q.value.trim() ? [{ id: "q", label: `검색: ${q.value.trim()}`, clear: () => (q.value = "") }] : []),
  ...(tag.value ? [{ id: "tag", label: `태그: ${tag.value}`, clear: () => (tag.value = "") }] : []),
]);
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap gap-2">
      <InputGroup class="h-9 w-full sm:w-72">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput v-model="q" type="search" placeholder="제목과 설명에서 찾기" aria-label="보드에서 찾기" />
      </InputGroup>
      <Select :model-value="tag || ALL" @update:model-value="(v) => (tag = v === ALL ? '' : String(v))">
        <SelectTrigger class="w-full data-[size=default]:h-9 sm:w-44" aria-label="태그로 거르기">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem :value="ALL">모든 태그</SelectItem>
          <SelectItem v-for="t in tags" :key="t" :value="t">{{ t }}</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <ul v-if="badges.length > 0" class="flex flex-wrap gap-2" aria-label="적용된 필터">
      <li v-for="badge in badges" :key="badge.id">
        <button
          type="button"
          class="group/filter rounded-full py-2 outline-none"
          :aria-label="`${badge.label} 필터 지우기`"
          @click="badge.clear"
        >
          <Badge
            variant="secondary"
            class="hover-accent group-focus-visible/filter:ring-3 group-focus-visible/filter:ring-ring/50"
          >
            {{ badge.label }}
            <X aria-hidden="true" />
          </Badge>
        </button>
      </li>
    </ul>
  </div>
</template>
