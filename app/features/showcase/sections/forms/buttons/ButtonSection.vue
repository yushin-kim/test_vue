<script setup lang="ts">
import { ref } from "vue";
import { ArchiveIcon, ArrowRightIcon, PencilIcon, PlusIcon, Trash2Icon } from "@lucide/vue";
import { toast } from "vue-sonner";

import { NuxtLink } from "#components";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const saving = ref(false);

function handleSave() {
  saving.value = true;
  setTimeout(() => {
    saving.value = false;
    toast.success("카드를 저장했어요.");
  }, 1500);
}
</script>

<template>
  <ShowcaseSection
    id="button"
    title="Button"
    description="행동을 실행하는 기본 버튼. variant 6종, size 8종(텍스트 4 + 아이콘 4)과 아이콘·로딩·링크(as-child) 조합을 지원합니다."
  >
    <DemoRow label="variant">
      <Button>카드 추가</Button>
      <Button variant="outline">필터 적용</Button>
      <Button variant="secondary">보관</Button>
      <Button variant="ghost">취소</Button>
      <Button variant="destructive">삭제</Button>
      <Button variant="link">자세히 보기</Button>
    </DemoRow>
    <DemoRow label="size (텍스트)">
      <Button variant="outline" size="xs">xs 보기</Button>
      <Button variant="outline" size="sm">sm 보기</Button>
      <Button variant="outline">default 보기</Button>
      <Button variant="outline" size="lg">lg 보기</Button>
    </DemoRow>
    <DemoRow label="size (아이콘 전용, aria-label 필수)">
      <Button variant="outline" size="icon-xs" aria-label="카드 수정">
        <PencilIcon />
      </Button>
      <Button variant="outline" size="icon-sm" aria-label="카드 수정">
        <PencilIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="카드 수정">
        <PencilIcon />
      </Button>
      <Button variant="outline" size="icon-lg" aria-label="카드 수정">
        <PencilIcon />
      </Button>
      <Button variant="ghost" size="icon" aria-label="카드 삭제">
        <Trash2Icon />
      </Button>
    </DemoRow>
    <DemoRow label="아이콘 + 텍스트 (data-icon=inline-start / inline-end)">
      <Button variant="outline">
        <PlusIcon data-icon="inline-start" />
        카드 추가
      </Button>
      <Button variant="secondary">
        칸 이동
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
      <Button variant="destructive">
        <Trash2Icon data-icon="inline-start" />
        삭제
      </Button>
      <Button variant="ghost" size="sm">
        <ArchiveIcon data-icon="inline-start" />
        보관함 열기
      </Button>
    </DemoRow>
    <DemoRow label="상태: disabled / 로딩(Spinner) / 클릭해서 저장">
      <Button variant="outline" disabled>저장</Button>
      <Button variant="outline" disabled>
        <Spinner data-icon="inline-start" />
        저장 중...
      </Button>
      <Button variant="outline" :disabled="saving" @click="handleSave">
        <Spinner v-if="saving" data-icon="inline-start" />
        {{ saving ? "저장 중..." : "저장" }}
      </Button>
      <Button variant="outline" aria-invalid="true">aria-invalid</Button>
    </DemoRow>
    <DemoRow label="as-child (NuxtLink를 버튼 모양으로)">
      <Button variant="outline" as-child>
        <NuxtLink to="/">
          보드로 이동
          <ArrowRightIcon data-icon="inline-end" />
        </NuxtLink>
      </Button>
      <Button variant="link" as-child>
        <NuxtLink to="/">학습 기록 보기</NuxtLink>
      </Button>
    </DemoRow>
  </ShowcaseSection>
</template>
