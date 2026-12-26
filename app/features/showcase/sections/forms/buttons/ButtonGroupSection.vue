<script setup lang="ts">
import {
  ArchiveIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
} from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { STATUSES } from "../data";
</script>

<template>
  <ShowcaseSection
    id="button-group"
    title="Button Group"
    description="관련 버튼을 하나로 묶어 경계선을 합칩니다. 가로·세로 방향, 구분선, 텍스트 칸, 입력창·Select와 함께 쓸 수 있습니다."
  >
    <DemoRow label="horizontal (기본)">
      <ButtonGroup aria-label="주 이동">
        <Button variant="outline">
          <ChevronLeftIcon data-icon="inline-start" />
          지난주
        </Button>
        <Button variant="outline">이번 주</Button>
        <Button variant="outline">
          다음 주
          <ChevronRightIcon data-icon="inline-end" />
        </Button>
      </ButtonGroup>
    </DemoRow>
    <DemoRow label="ButtonGroupSeparator (분할 버튼)">
      <ButtonGroup>
        <Button variant="secondary">저장</Button>
        <ButtonGroupSeparator />
        <Button variant="secondary" size="icon" aria-label="저장 옵션 더 보기">
          <ChevronDownIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="sm">
          <CopyIcon data-icon="inline-start" />
          복제
        </Button>
        <Button variant="outline" size="sm">
          <ArchiveIcon data-icon="inline-start" />
          보관
        </Button>
        <Button variant="outline" size="sm">
          <Trash2Icon data-icon="inline-start" />
          삭제
        </Button>
      </ButtonGroup>
    </DemoRow>
    <DemoRow label="중첩 그룹 (그룹 사이 간격 자동)">
      <ButtonGroup>
        <ButtonGroup>
          <Button variant="outline" size="icon" aria-label="이전 카드">
            <ChevronLeftIcon />
          </Button>
          <Button variant="outline" size="icon" aria-label="다음 카드">
            <ChevronRightIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="outline">1</Button>
          <Button variant="outline">2</Button>
          <Button variant="outline">3</Button>
        </ButtonGroup>
      </ButtonGroup>
    </DemoRow>
    <DemoRow label="ButtonGroupText + Input / Select + Input">
      <ButtonGroup>
        <ButtonGroupText as-child>
          <Label for="bg-tag">태그</Label>
        </ButtonGroupText>
        <Input id="bg-tag" placeholder="예: 시험" class="w-40" />
        <Button variant="outline">
          <PlusIcon data-icon="inline-start" />
          추가
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Select default-value="all">
          <SelectTrigger aria-label="검색 범위">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체</SelectItem>
            <SelectItem v-for="s in STATUSES" :key="s.value" :value="s.value">{{ s.label }}</SelectItem>
          </SelectContent>
        </Select>
        <Input placeholder="카드 검색" aria-label="카드 검색" class="w-44" />
        <Button variant="outline" size="icon" aria-label="검색">
          <SearchIcon />
        </Button>
      </ButtonGroup>
    </DemoRow>
    <DemoRow label="orientation=vertical">
      <ButtonGroup orientation="vertical" aria-label="글자 크기">
        <Button variant="outline" size="icon" aria-label="크게">
          <PlusIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="작게">
          <MinusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical">
        <Button variant="outline">할 일로 이동</Button>
        <Button variant="outline">진행 중으로 이동</Button>
        <Button variant="outline">완료로 이동</Button>
      </ButtonGroup>
    </DemoRow>
  </ShowcaseSection>
</template>
