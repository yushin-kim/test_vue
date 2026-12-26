<script setup lang="ts">
import { ref } from "vue";
import { ComboboxLabel } from "reka-ui";

import {
  Combobox,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxList,
  ComboboxSeparator,
  ComboboxViewport,
} from "@/components/ui/combobox";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { SUBJECT_GROUPS, SUBJECTS } from "../data";
import ComboboxField from "./ComboboxField.vue";
import ComboboxOption from "./ComboboxOption.vue";
import TagCombobox from "./TagCombobox.vue";

const subject = ref<string | null>("알고리즘");
</script>

<template>
  <ShowcaseSection
    id="combobox"
    title="Combobox"
    description="입력해서 걸러 고르는 선택 상자(Reka UI 기반). ComboboxList 안에 v-for로 ComboboxItem을 그리면 입력한 글자에 맞게 걸러집니다. 그룹, 지우기 버튼, 여러 개 선택(칩)을 지원합니다."
  >
    <DemoRow label="기본 · 빈 결과 · v-model">
      <Combobox v-model="subject" open-on-click>
        <ComboboxField placeholder="과목 검색" aria-label="과목" class="w-56" />
        <ComboboxList align="start" :side-offset="6">
          <ComboboxEmpty>검색 결과가 없어요.</ComboboxEmpty>
          <ComboboxViewport>
            <ComboboxOption v-for="item in SUBJECTS" :key="item" :value="item" />
          </ComboboxViewport>
        </ComboboxList>
      </Combobox>
      <span class="text-sm text-muted-foreground">선택: {{ subject ?? "없음" }}</span>
    </DemoRow>
    <DemoRow label="그룹 (ComboboxGroup + ComboboxLabel) · 지우기 버튼">
      <Combobox open-on-click>
        <ComboboxField placeholder="과목 검색" aria-label="과목 (그룹)" show-clear class="w-56" />
        <ComboboxList align="start" :side-offset="6">
          <ComboboxEmpty>검색 결과가 없어요.</ComboboxEmpty>
          <ComboboxViewport>
            <ComboboxGroup v-for="group in SUBJECT_GROUPS" :key="group.value">
              <!-- 구분선은 앞에 보이는 그룹이 있을 때만 그린다 (검색으로 앞 그룹이 모두 숨으면 필요 없다) -->
              <ComboboxSeparator
                class="hidden [[data-slot=combobox-group]:not([hidden])~[data-slot=combobox-group]>&]:block"
              />
              <ComboboxLabel class="px-2 py-1.5 text-xs text-muted-foreground">{{ group.value }}</ComboboxLabel>
              <ComboboxOption v-for="item in group.items" :key="item" :value="item" />
            </ComboboxGroup>
          </ComboboxViewport>
        </ComboboxList>
      </Combobox>
    </DemoRow>
    <DemoRow label="multiple (칩)" class="block max-w-md">
      <TagCombobox />
    </DemoRow>
    <DemoRow label="disabled / aria-invalid">
      <Combobox default-value="운영체제" disabled>
        <ComboboxField aria-label="과목 (비활성)" class="w-48" />
      </Combobox>
      <div class="grid gap-1.5">
        <Combobox open-on-click>
          <ComboboxField aria-label="과목 (오류)" aria-invalid="true" placeholder="과목 검색" class="w-48" />
          <ComboboxList align="start" :side-offset="6">
            <ComboboxEmpty>검색 결과가 없어요.</ComboboxEmpty>
            <ComboboxViewport>
              <ComboboxOption v-for="item in SUBJECTS" :key="item" :value="item" />
            </ComboboxViewport>
          </ComboboxList>
        </Combobox>
        <p class="text-sm text-destructive">과목을 골라 주세요.</p>
      </div>
    </DemoRow>
  </ShowcaseSection>
</template>
