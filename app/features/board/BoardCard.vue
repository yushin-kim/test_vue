<script setup lang="ts">
import { ArrowRight, MoreHorizontal, Pencil, Trash2 } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { statusMeta, statusOrder, type CardStatus, type StudyCard } from "@/features/cards/types";

import CardItem from "./CardItem.vue";

/** 보드의 카드: 누르면 상세로 가고, 끌거나 메뉴로 칸을 옮긴다. 끌기가 어려운 터치 화면과 키보드에서는 메뉴를 쓴다. */
const props = defineProps<{ card: StudyCard; today: string; moving: boolean }>();
defineEmits<{ move: [status: CardStatus]; edit: []; remove: [] }>();

const targets = computed(() => statusOrder.filter((s) => s !== props.card.status));
</script>

<template>
  <CardItem :card="card" :today="today" :draggable="!moving" :class="{ 'opacity-60': moving }">
    <template #action>
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button
            variant="ghost"
            size="icon-lg"
            class="relative z-10 -my-2 -mr-2"
            :aria-label="`${card.title} 메뉴`"
            :disabled="moving"
          >
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" class="w-48">
          <DropdownMenuItem v-for="s in targets" :key="s" @select="$emit('move', s)">
            <ArrowRight />
            ‘{{ statusMeta[s].label }}’ 칸으로 옮기기
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem @select="$emit('edit')">
            <Pencil />
            수정
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" @select="$emit('remove')">
            <Trash2 />
            삭제
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </template>
  </CardItem>
</template>
