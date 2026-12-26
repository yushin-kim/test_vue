<script setup lang="ts">
import { ref } from "vue";
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon, LinkIcon, SearchIcon, SendIcon, XIcon } from "@lucide/vue";
import { toast } from "vue-sonner";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Spinner } from "@/components/ui/spinner";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const showPassword = ref(false);
const copied = ref(false);
const query = ref("");
const memo = ref("");

function handleCopy() {
  copied.value = true;
  toast.success("공유 링크를 복사했어요.");
  setTimeout(() => (copied.value = false), 1500);
}

function saveMemo() {
  toast.success("메모를 저장했어요.");
  memo.value = "";
}
</script>

<template>
  <ShowcaseSection
    id="input-group"
    title="Input Group"
    description="입력창 앞뒤(inline-start/end)나 위아래(block-start/end)에 아이콘, 텍스트, 버튼, Kbd, Spinner를 붙입니다. 입력 요소는 InputGroupInput / InputGroupTextarea를 씁니다."
  >
    <DemoRow label="아이콘 · 텍스트 · Kbd addon" class="grid gap-3 sm:grid-cols-2">
      <InputGroup>
        <InputGroupInput v-model="query" placeholder="카드 검색" aria-label="카드 검색" />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupButton v-if="query" size="icon-xs" aria-label="검색어 지우기" @click="query = ''">
            <XIcon />
          </InputGroupButton>
          <KbdGroup v-else>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="참고 링크" placeholder="docs.example.com" class="pl-0.5" />
        <InputGroupAddon align="inline-end">
          <LinkIcon />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="목표 시간" type="number" :default-value="90" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>분 / 하루</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="카드 검색 중" default-value="알고리즘" readonly />
        <InputGroupAddon align="inline-end">
          <Spinner />
          <InputGroupText>검색 중</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </DemoRow>
    <DemoRow label="InputGroupButton (icon-xs / xs)" class="grid gap-3 sm:grid-cols-2">
      <InputGroup>
        <InputGroupInput
          aria-label="스터디 그룹 비밀번호"
          :type="showPassword ? 'text' : 'password'"
          default-value="studyboard"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            :aria-label="showPassword ? '비밀번호 숨기기' : '비밀번호 보기'"
            @click="showPassword = !showPassword"
          >
            <EyeOffIcon v-if="showPassword" />
            <EyeIcon v-else />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="공유 링크" readonly default-value="studyboard.app/b/k8f2" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary" @click="handleCopy">
            <CheckIcon v-if="copied" />
            <CopyIcon v-else />
            {{ copied ? "복사됨" : "복사" }}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </DemoRow>
    <DemoRow label="Textarea + block-start / block-end addon" class="block">
      <InputGroup>
        <InputGroupAddon align="block-start" class="border-b">
          <InputGroupText class="font-medium text-foreground">학습 메모</InputGroupText>
        </InputGroupAddon>
        <InputGroupTextarea
          v-model="memo"
          aria-label="학습 메모"
          placeholder="오늘 공부한 내용을 짧게 남겨 보세요."
          maxlength="200"
        />
        <InputGroupAddon align="block-end" class="border-t">
          <InputGroupText class="tabular-nums">{{ memo.length }}/200</InputGroupText>
          <InputGroupButton variant="secondary" size="xs" class="ml-auto" :disabled="!memo.trim()" @click="saveMemo">
            <SendIcon />
            저장
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </DemoRow>
    <DemoRow label="상태: disabled / aria-invalid" class="grid gap-3 sm:grid-cols-2">
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput aria-label="카드 검색 (비활성)" placeholder="카드 검색" disabled />
      </InputGroup>
      <div class="grid gap-2">
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>#</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput aria-label="태그" aria-invalid="true" default-value="시험 대비 태그 이름이 너무 길어요" />
        </InputGroup>
        <p class="text-sm text-destructive">태그는 10자 이내로 입력해 주세요.</p>
      </div>
    </DemoRow>
  </ShowcaseSection>
</template>
