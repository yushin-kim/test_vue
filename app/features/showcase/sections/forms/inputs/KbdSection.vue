<script setup lang="ts">
import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const SHORTCUTS = [
  { label: "카드 추가", keys: ["N"] },
  { label: "검색", keys: ["/"] },
  { label: "명령 팔레트", keys: ["Ctrl", "K"] },
  { label: "저장", keys: ["Ctrl", "Enter"] },
  { label: "닫기", keys: ["Esc"] },
];
</script>

<template>
  <ShowcaseSection
    id="kbd"
    title="Kbd"
    description="키보드 단축키 표시. 여러 키는 KbdGroup으로 묶고, 아이콘을 넣을 수 있습니다. 버튼·툴팁·입력창 안에서도 씁니다."
  >
    <DemoRow label="단일 키 / KbdGroup / 아이콘">
      <Kbd>Esc</Kbd>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <span class="text-xs text-muted-foreground">+</span>
        <Kbd>Shift</Kbd>
        <span class="text-xs text-muted-foreground">+</span>
        <Kbd>P</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd aria-label="왼쪽 화살표">
          <ArrowLeftIcon />
        </Kbd>
        <Kbd aria-label="오른쪽 화살표">
          <ArrowRightIcon />
        </Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd aria-label="위쪽 화살표">
          <ArrowUpIcon />
        </Kbd>
        <Kbd aria-label="아래쪽 화살표">
          <ArrowDownIcon />
        </Kbd>
      </KbdGroup>
    </DemoRow>
    <DemoRow label="버튼 · 툴팁 안에서">
      <Button variant="outline">
        검색
        <Kbd>/</Kbd>
      </Button>
      <Tooltip>
        <TooltipTrigger as-child>
          <Button variant="outline">칸 이동</Button>
        </TooltipTrigger>
        <TooltipContent>
          다음 칸으로 이동
          <KbdGroup>
            <Kbd>Shift</Kbd>
            <Kbd>
              <ArrowRightIcon />
            </Kbd>
          </KbdGroup>
        </TooltipContent>
      </Tooltip>
    </DemoRow>
    <DemoRow label="단축키 목록" class="block">
      <dl class="divide-y rounded-lg border">
        <div v-for="s in SHORTCUTS" :key="s.label" class="flex items-center justify-between px-3 py-2 text-sm">
          <dt>{{ s.label }}</dt>
          <dd>
            <KbdGroup>
              <Kbd v-for="k in s.keys" :key="k">{{ k }}</Kbd>
            </KbdGroup>
          </dd>
        </div>
      </dl>
    </DemoRow>
  </ShowcaseSection>
</template>
