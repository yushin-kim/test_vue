<script setup lang="ts">
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";
</script>

<template>
  <ShowcaseSection
    id="label"
    title="Label"
    description="입력 요소의 이름표. for로 연결하며, 형제(peer) 요소가 disabled면 함께 흐려집니다."
  >
    <DemoRow label="for로 입력창 연결 · 필수 표시" class="grid gap-3 sm:grid-cols-2">
      <div class="grid gap-2">
        <Label for="label-title">제목 <span class="text-destructive">*</span></Label>
        <Input id="label-title" required placeholder="예: 네트워크 4장" />
      </div>
      <div class="grid gap-2">
        <Label for="label-due">마감일 <span class="font-normal text-muted-foreground">(선택)</span></Label>
        <Input id="label-due" placeholder="12월 12일 (토)" />
      </div>
    </DemoRow>
    <DemoRow label="체크박스와 함께 · disabled peer">
      <div class="flex items-center gap-2">
        <Checkbox id="label-remind" :default-value="true" />
        <Label for="label-remind">마감 하루 전에 알림 받기</Label>
      </div>
      <div class="flex items-center gap-2">
        <Checkbox id="label-share" disabled />
        <Label for="label-share">스터디 그룹에 공유 (준비 중)</Label>
      </div>
    </DemoRow>
  </ShowcaseSection>
</template>
