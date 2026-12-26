<script setup lang="ts" generic="T extends string">
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

defineProps<{ label: string; options: { value: T; label: string }[] }>();

// defineModel: 부모가 v-model로 넘긴 값. 여기서 바꾸면 부모의 값도 바뀐다.
const model = defineModel<T>({ required: true });
</script>

<template>
  <div class="space-y-1.5">
    <Label class="text-xs text-muted-foreground">{{ label }}</Label>
    <!-- 선택된 버튼을 다시 누르면 빈 값이 오므로, 값이 있을 때만 바꾼다 -->
    <ToggleGroup
      type="single"
      variant="outline"
      size="sm"
      :model-value="model"
      :aria-label="label"
      @update:model-value="(v) => v && (model = v as T)"
    >
      <ToggleGroupItem v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</ToggleGroupItem>
    </ToggleGroup>
  </div>
</template>
