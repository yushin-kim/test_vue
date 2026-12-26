<script setup lang="ts">
import { ArrowRightIcon, CalendarClockIcon, CopyIcon, EyeIcon, PencilIcon, Trash2Icon } from "@lucide/vue";
import { ref } from "vue";
import { toast } from "vue-sonner";

import { Badge } from "@/components/ui/badge";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import DemoRow from "@/features/showcase/DemoRow.vue";

import { type CardStatus, isStatus, STATUS_LABEL, STATUSES } from "./shared";
import StatusLabel from "./StatusLabel.vue";

const status = ref<CardStatus>("doing");
const pinned = ref(false);

function moveTo(value: unknown) {
  if (!isStatus(value)) return;
  status.value = value;
  toast.success(`${STATUS_LABEL[value]} 칸으로 옮겼어요.`);
}
</script>

<template>
  <DemoRow label="카드를 우클릭(모바일은 길게 누르기)해 메뉴 열기">
    <div class="w-80 max-w-full space-y-2 rounded-lg bg-muted p-3">
      <p class="flex items-center gap-2 text-sm font-semibold">
        <StatusLabel :status="status" class="text-sm font-semibold text-foreground" />
      </p>
      <ContextMenu>
        <ContextMenuTrigger as-child>
          <div
            tabindex="0"
            class="space-y-2 rounded-md border bg-card p-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <p class="line-clamp-2 text-sm font-semibold">{{ pinned ? "[중요] " : "" }}React 훅 정리</p>
            <div class="flex flex-wrap gap-1">
              <Badge variant="secondary">React</Badge>
              <Badge variant="secondary">프론트엔드</Badge>
            </div>
            <p class="inline-flex items-center gap-1 text-xs text-due-soon">
              <CalendarClockIcon class="size-4" />
              12월 7일 (월) · D-2
            </p>
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent class="w-56">
          <ContextMenuLabel>카드</ContextMenuLabel>
          <ContextMenuGroup>
            <ContextMenuItem @select="toast('카드 상세를 열었어요.')">
              <EyeIcon />
              열기
              <ContextMenuShortcut>↵</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem @select="toast('카드 수정 화면을 열었어요.')">
              <PencilIcon />
              수정
              <ContextMenuShortcut>⌘E</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem @select="toast.success('카드를 복제했어요.')">
              <CopyIcon />
              복제
              <ContextMenuShortcut>⌘D</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>
                <ArrowRightIcon />
                칸 이동
              </ContextMenuSubTrigger>
              <ContextMenuSubContent class="w-36">
                <ContextMenuRadioGroup :model-value="status" @update:model-value="moveTo">
                  <ContextMenuRadioItem v-for="s in STATUSES" :key="s" :value="s">
                    {{ STATUS_LABEL[s] }}
                  </ContextMenuRadioItem>
                </ContextMenuRadioGroup>
              </ContextMenuSubContent>
            </ContextMenuSub>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuCheckboxItem v-model="pinned">중요 표시</ContextMenuCheckboxItem>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive" @select="toast('카드를 삭제했어요.')">
            <Trash2Icon />
            삭제
            <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  </DemoRow>
</template>
