<script setup lang="ts">
import {
  ArchiveIcon,
  ArrowRightIcon,
  CalendarClockIcon,
  CopyIcon,
  EllipsisIcon,
  LinkIcon,
  PencilIcon,
  Trash2Icon,
} from "@lucide/vue";
import { ref } from "vue";
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { type CardStatus, isStatus, STATUS_LABEL, STATUSES } from "./shared";
import StatusLabel from "./StatusLabel.vue";

const status = ref<CardStatus>("doing");

function moveTo(value: unknown) {
  if (isStatus(value)) status.value = value;
}
</script>

<template>
  <div class="flex items-center gap-3">
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline" size="lg">
          <EllipsisIcon />
          카드 메뉴
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="w-56">
        <DropdownMenuLabel>React 훅 정리</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem @select="toast('카드 수정 화면을 열었어요.')">
            <PencilIcon />
            수정
            <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem @select="toast.success('카드를 복제했어요.')">
            <CopyIcon />
            복제
            <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem @select="toast.success('링크를 복사했어요.')">
            <LinkIcon />
            링크 복사
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <ArrowRightIcon />
              칸 이동
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent class="w-36">
              <DropdownMenuRadioGroup :model-value="status" @update:model-value="moveTo">
                <DropdownMenuRadioItem v-for="s in STATUSES" :key="s" :value="s">
                  {{ STATUS_LABEL[s] }}
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem @select="toast('카드를 보관했어요.')">
            <ArchiveIcon />
            보관
          </DropdownMenuItem>
          <DropdownMenuItem disabled>
            <CalendarClockIcon />
            알림 설정 (준비 중)
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" @select="toast('카드를 삭제했어요.')">
          <Trash2Icon />
          삭제
          <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    <StatusLabel :status="status" />
  </div>
</template>
