<script setup lang="ts">
import ButtonGroupSection from "./buttons/ButtonGroupSection.vue";
import ButtonSection from "./buttons/ButtonSection.vue";
import ToggleGroupSection from "./buttons/ToggleGroupSection.vue";
import ToggleSection from "./buttons/ToggleSection.vue";
import CheckboxSection from "./choices/CheckboxSection.vue";
import RadioGroupSection from "./choices/RadioGroupSection.vue";
import SliderSection from "./choices/SliderSection.vue";
import SwitchSection from "./choices/SwitchSection.vue";
import CalendarSection from "./dates/CalendarSection.vue";
import FieldSection from "./field/FieldSection.vue";
import InputGroupSection from "./inputs/InputGroupSection.vue";
import InputOtpSection from "./inputs/InputOtpSection.vue";
import InputSection from "./inputs/InputSection.vue";
import KbdSection from "./inputs/KbdSection.vue";
import LabelSection from "./inputs/LabelSection.vue";
import TextareaSection from "./inputs/TextareaSection.vue";
import ComboboxSection from "./selects/ComboboxSection.vue";
import NativeSelectSection from "./selects/NativeSelectSection.vue";
import SelectSection from "./selects/SelectSection.vue";

/** 입력·폼 컨트롤 그룹. 섹션 순서와 id는 ./toc.ts의 formsToc와 같다. */
</script>

<template>
  <div class="space-y-12">
    <ButtonSection />
    <ButtonGroupSection />
    <ToggleSection />
    <ToggleGroupSection />
    <InputSection />
    <InputGroupSection />
    <InputOtpSection />
    <TextareaSection />
    <LabelSection />
    <FieldSection />
    <CheckboxSection />
    <RadioGroupSection />
    <SwitchSection />
    <SliderSection />
    <SelectSection />
    <NativeSelectSection />
    <ComboboxSection />
    <CalendarSection />
    <KbdSection />
  </div>
</template>
