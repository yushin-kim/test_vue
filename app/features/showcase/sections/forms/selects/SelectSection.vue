<script setup lang="ts">
import { ref } from "vue";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { STATUSES, SUBJECT_GROUPS, type StatusValue } from "../data";
import StatusOption from "./StatusOption.vue";

const status = ref<StatusValue>("todo");
const doneStatus = ref<StatusValue>("done");
const targetStatus = ref<StatusValue>();
</script>

<template>
  <ShowcaseSection
    id="select"
    title="Select"
    description="목록에서 하나를 고르는 드롭다운. SelectGroup / SelectLabel / SelectSeparator로 묶고, size(sm, default)와 position(item-aligned, popper)을 고를 수 있습니다."
  >
    <!-- SelectValue는 고른 항목의 글자만 보여 주므로, 상태 점까지 보이려면 슬롯에 StatusOption을 넣는다 -->
    <DemoRow label="기본 · 상태 점 · v-model">
      <Select v-model="status">
        <SelectTrigger aria-label="카드 상태" class="w-36">
          <SelectValue><StatusOption :value="status" /></SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem v-for="s in STATUSES" :key="s.value" :value="s.value">
            <StatusOption :value="s.value" />
          </SelectItem>
        </SelectContent>
      </Select>
      <span class="text-sm text-muted-foreground">value: {{ status }}</span>
    </DemoRow>
    <DemoRow label="그룹 · 라벨 · 구분선 · disabled 항목 · position=popper">
      <Select>
        <SelectTrigger aria-label="과목" class="w-48">
          <SelectValue placeholder="과목 선택" />
        </SelectTrigger>
        <SelectContent position="popper">
          <template v-for="(group, i) in SUBJECT_GROUPS" :key="group.value">
            <SelectSeparator v-if="i > 0" />
            <SelectGroup>
              <SelectLabel>{{ group.value }}</SelectLabel>
              <SelectItem v-for="item in group.items" :key="item" :value="item" :disabled="item === '이산수학'">
                {{ item }}
              </SelectItem>
            </SelectGroup>
          </template>
        </SelectContent>
      </Select>
    </DemoRow>
    <DemoRow label="size=sm / disabled / aria-invalid">
      <Select default-value="due">
        <SelectTrigger size="sm" aria-label="정렬">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="due">마감일 순</SelectItem>
          <SelectItem value="created">만든 날짜 순</SelectItem>
        </SelectContent>
      </Select>
      <Select v-model="doneStatus" disabled>
        <SelectTrigger aria-label="상태 (비활성)" class="w-32">
          <SelectValue><StatusOption :value="doneStatus" /></SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem v-for="s in STATUSES" :key="s.value" :value="s.value">
            <StatusOption :value="s.value" />
          </SelectItem>
        </SelectContent>
      </Select>
      <div class="grid gap-1.5">
        <Select v-model="targetStatus">
          <SelectTrigger aria-invalid="true" aria-label="칸 (오류)" class="w-40">
            <!-- 고르기 전에는 슬롯이 비어 placeholder가 보인다 -->
            <SelectValue placeholder="칸 선택">
              <StatusOption v-if="targetStatus" :value="targetStatus" />
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem v-for="s in STATUSES" :key="s.value" :value="s.value">
              <StatusOption :value="s.value" />
            </SelectItem>
          </SelectContent>
        </Select>
        <p class="text-sm text-destructive">이동할 칸을 골라 주세요.</p>
      </div>
    </DemoRow>
    <DemoRow label="긴 목록 (스크롤 버튼)">
      <Select>
        <SelectTrigger aria-label="반복 요일 수" class="w-40">
          <SelectValue placeholder="주당 학습 횟수" />
        </SelectTrigger>
        <SelectContent class="max-h-48">
          <SelectItem v-for="n in 14" :key="n" :value="String(n)">주 {{ n }}회</SelectItem>
        </SelectContent>
      </Select>
    </DemoRow>
  </ShowcaseSection>
</template>
