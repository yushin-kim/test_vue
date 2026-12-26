<script setup lang="ts">
import { CheckCircle2Icon, PlusIcon } from "@lucide/vue";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";
</script>

<template>
  <ShowcaseSection
    id="avatar"
    title="Avatar"
    description="사용자나 스터디 멤버를 나타냅니다. 이미지가 없으면 이니셜 대체 텍스트를 보여 줍니다."
  >
    <DemoRow label="size: sm / default / lg">
      <Avatar size="sm">
        <AvatarFallback>김</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>김</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>김</AvatarFallback>
      </Avatar>
    </DemoRow>
    <DemoRow label="AvatarImage (로컬 SVG) / 이미지 실패 시 Fallback">
      <Avatar size="lg">
        <AvatarImage src="/study-logo.svg" alt="스터디 로고" class="bg-foreground p-2" />
        <AvatarFallback>SB</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <!-- 일부러 없는 파일: 이미지 로드 실패 → Fallback 표시를 보여 준다 (콘솔의 404는 의도된 것) -->
        <AvatarImage src="/not-found.svg" alt="이지은" />
        <AvatarFallback>이지</AvatarFallback>
      </Avatar>
    </DemoRow>
    <DemoRow label="AvatarBadge (상태 표시 + 텍스트)">
      <div class="flex items-center gap-2">
        <Avatar size="sm">
          <AvatarFallback>박</AvatarFallback>
          <AvatarBadge class="bg-status-done" />
        </Avatar>
        <span class="text-sm">박서준 · 학습 중</span>
      </div>
      <div class="flex items-center gap-2">
        <Avatar>
          <AvatarFallback>최</AvatarFallback>
          <AvatarBadge class="bg-status-todo" />
        </Avatar>
        <span class="text-sm">최유나 · 자리 비움</span>
      </div>
      <div class="flex items-center gap-2">
        <Avatar size="lg">
          <AvatarFallback>정</AvatarFallback>
          <AvatarBadge>
            <CheckCircle2Icon />
          </AvatarBadge>
        </Avatar>
        <span class="text-sm">정하늘 · 인증됨</span>
      </div>
    </DemoRow>
    <DemoRow label="AvatarGroup + AvatarGroupCount">
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>김</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>이</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>박</AvatarFallback>
        </Avatar>
        <AvatarGroupCount class="text-xs tabular-nums">+4</AvatarGroupCount>
      </AvatarGroup>
      <AvatarGroup>
        <Avatar size="lg">
          <AvatarFallback>김</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>이</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>
          <PlusIcon />
        </AvatarGroupCount>
      </AvatarGroup>
    </DemoRow>
  </ShowcaseSection>
</template>
