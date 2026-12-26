<script setup lang="ts">
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";
</script>

<template>
  <ShowcaseSection
    id="input"
    title="Input"
    description="한 줄 입력창. 기본 input 속성(type, placeholder, disabled, readonly)을 그대로 받고, aria-invalid로 오류 상태를 표시합니다."
  >
    <DemoRow label="기본 / type" class="grid gap-3 sm:grid-cols-2">
      <div class="grid gap-2">
        <Label for="input-title">카드 제목</Label>
        <Input id="input-title" placeholder="예: 운영체제 3장 정리" />
      </div>
      <div class="grid gap-2">
        <Label for="input-email">알림 받을 이메일</Label>
        <Input id="input-email" type="email" placeholder="study@example.com" />
      </div>
      <div class="grid gap-2">
        <Label for="input-minutes">예상 학습 시간(분)</Label>
        <Input id="input-minutes" type="number" min="0" step="10" :default-value="50" />
      </div>
      <div class="grid gap-2">
        <Label for="input-file">첨부 파일</Label>
        <Input id="input-file" type="file" />
      </div>
    </DemoRow>
    <DemoRow label="상태: disabled / readonly / aria-invalid" class="grid gap-3 sm:grid-cols-3">
      <div class="grid gap-2">
        <Label for="input-disabled">카드 ID</Label>
        <Input id="input-disabled" disabled default-value="SB-0142" class="font-mono" />
      </div>
      <div class="grid gap-2">
        <Label for="input-readonly">만든 날짜</Label>
        <Input id="input-readonly" readonly default-value="12월 5일 (토)" />
      </div>
      <div class="grid gap-2">
        <Label for="input-invalid">카드 제목</Label>
        <Input id="input-invalid" aria-invalid="true" aria-describedby="input-invalid-msg" placeholder="제목 없음" />
        <p id="input-invalid-msg" class="text-sm text-destructive">제목을 입력해 주세요.</p>
      </div>
    </DemoRow>
  </ShowcaseSection>
</template>
