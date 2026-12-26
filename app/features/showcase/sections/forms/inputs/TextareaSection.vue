<script setup lang="ts">
import { computed, ref } from "vue";
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const description = ref("");
const tooLong = computed(() => description.value.length > 120);
</script>

<template>
  <ShowcaseSection
    id="textarea"
    title="Textarea"
    description="여러 줄 입력창. field-sizing-content로 내용에 맞춰 높이가 늘어나며, disabled·aria-invalid 상태를 지원합니다."
  >
    <DemoRow label="기본 (내용에 따라 자동으로 늘어남)" class="block space-y-2">
      <Label for="textarea-desc">카드 설명</Label>
      <Textarea
        id="textarea-desc"
        v-model="description"
        placeholder="무엇을, 어디까지 공부할지 적어 주세요."
        :aria-invalid="tooLong"
      />
      <p :class="tooLong ? 'text-sm text-destructive' : 'text-sm text-muted-foreground tabular-nums'">
        {{ tooLong ? `120자를 넘었어요. (${description.length}자) 내용을 줄여 주세요.` : `${description.length}/120` }}
      </p>
    </DemoRow>
    <DemoRow label="disabled / aria-invalid" class="grid gap-3 sm:grid-cols-2">
      <Textarea aria-label="보관된 카드 설명" disabled default-value="보관된 카드는 수정할 수 없어요." />
      <Textarea aria-label="카드 설명 (오류)" aria-invalid="true" placeholder="설명을 입력해 주세요." />
    </DemoRow>
    <DemoRow label="버튼과 함께">
      <div class="grid w-full gap-2">
        <Textarea aria-label="댓글" placeholder="스터디원에게 남길 말을 적어 주세요." />
        <div class="flex justify-end gap-2">
          <Button variant="ghost">취소</Button>
          <Button variant="outline" @click="toast.success('댓글을 남겼어요.')">댓글 남기기</Button>
        </div>
      </div>
    </DemoRow>
  </ShowcaseSection>
</template>
