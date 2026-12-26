<script setup lang="ts">
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

/** 자식 1: 값을 보여 주고, 바꾸고 싶으면 부모에게 change 이벤트로 알린다. 스스로 상태를 갖지 않는다. */
defineProps<{ minutes: number }>();
const emit = defineEmits<{ change: [next: number] }>();
</script>

<template>
  <div class="space-y-3">
    <Label id="minutes-label">하루 학습 시간</Label>
    <Slider
      aria-labelledby="minutes-label"
      :min="10"
      :max="180"
      :step="10"
      :model-value="[minutes]"
      @update:model-value="(values) => values && emit('change', values[0]!)"
    />
  </div>
</template>
