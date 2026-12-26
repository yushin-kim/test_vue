<script setup lang="ts">
import { CalendarClockIcon, FileTextIcon, FolderKanbanIcon, PlusIcon, SettingsIcon, TagIcon } from "@lucide/vue";

import {
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
  useCommand,
} from "@/components/ui/command";

/** 인라인 팔레트와 CommandDialog가 함께 쓰는 목록. 반드시 Command 안에서 렌더한다. */
const emit = defineEmits<{ run: [message: string] }>();

const { filterState } = useCommand();

const CARD_RESULTS = [
  { title: "React 훅 정리", meta: "진행 중 · D-2" },
  { title: "DP 문제 5개 풀기", meta: "할 일 · 3일 지남" },
  { title: "영어 단어 50개 외우기", meta: "완료" },
];
</script>

<template>
  <CommandEmpty>찾는 결과가 없어요. 다른 검색어를 입력해 보세요.</CommandEmpty>
  <CommandGroup heading="카드">
    <CommandItem
      v-for="card in CARD_RESULTS"
      :key="card.title"
      :value="card.title"
      @select="emit('run', `'${card.title}' 카드를 열었어요.`)"
    >
      <FileTextIcon />
      <span>{{ card.title }}</span>
      <span class="ml-auto text-xs text-muted-foreground">{{ card.meta }}</span>
    </CommandItem>
  </CommandGroup>
  <!-- 검색 중에는 구분선을 숨긴다. -->
  <CommandSeparator v-if="!filterState.search" />
  <CommandGroup heading="명령">
    <CommandItem value="카드 추가" @select="emit('run', '새 카드를 만들었어요.')">
      <PlusIcon />
      카드 추가
      <CommandShortcut>⌘N</CommandShortcut>
    </CommandItem>
    <CommandItem value="태그 관리" @select="emit('run', '태그 관리 화면을 열었어요.')">
      <TagIcon />
      태그 관리
    </CommandItem>
    <CommandItem value="마감 임박 카드 보기" @select="emit('run', '마감 임박 카드만 보여 줘요.')">
      <CalendarClockIcon />
      마감 임박 카드 보기
    </CommandItem>
    <CommandItem value="보드 이동" @select="emit('run', '다른 보드로 이동했어요.')">
      <FolderKanbanIcon />
      보드 이동
    </CommandItem>
    <CommandItem value="설정" disabled>
      <SettingsIcon />
      설정 (준비 중)
      <CommandShortcut>⌘,</CommandShortcut>
    </CommandItem>
  </CommandGroup>
</template>
