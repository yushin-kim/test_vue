<script setup lang="ts">
import { ArchiveIcon, PlusIcon, Share2Icon, Trash2Icon } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import DemoRow from "@/features/showcase/DemoRow.vue";

const ICON_ACTIONS = [
  { label: "카드 보관", icon: ArchiveIcon },
  { label: "링크 공유", icon: Share2Icon },
  { label: "카드 삭제", icon: Trash2Icon },
];

const SIDES = [
  { side: "top", label: "위" },
  { side: "right", label: "오른쪽" },
  { side: "bottom", label: "아래" },
  { side: "left", label: "왼쪽" },
] as const;
</script>

<template>
  <DemoRow label="아이콘 버튼 이름 표시">
    <Tooltip v-for="{ label, icon } in ICON_ACTIONS" :key="label">
      <TooltipTrigger as-child>
        <Button variant="ghost" size="icon-lg" :aria-label="label">
          <component :is="icon" class="size-5" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{{ label }}</TooltipContent>
    </Tooltip>
  </DemoRow>
  <DemoRow label="단축키 함께 표시 (Kbd)">
    <Tooltip>
      <TooltipTrigger as-child>
        <Button variant="outline" size="lg">
          <PlusIcon />
          카드 추가
        </Button>
      </TooltipTrigger>
      <TooltipContent>새 카드 만들기 <Kbd>N</Kbd></TooltipContent>
    </Tooltip>
  </DemoRow>
  <DemoRow label="side">
    <Tooltip v-for="{ side, label } in SIDES" :key="side">
      <TooltipTrigger as-child>
        <Button variant="outline" size="lg">{{ label }}</Button>
      </TooltipTrigger>
      <TooltipContent :side="side">{{ label }}에 표시돼요</TooltipContent>
    </Tooltip>
  </DemoRow>
  <DemoRow label="비활성 버튼에 이유 안내 (span으로 감싸기)">
    <Tooltip>
      <TooltipTrigger as-child>
        <span tabindex="0" class="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <Button size="lg" variant="outline" disabled>칸 이동</Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>완료된 카드는 옮길 수 없어요. 먼저 상태를 바꿔 주세요.</TooltipContent>
    </Tooltip>
  </DemoRow>
</template>
