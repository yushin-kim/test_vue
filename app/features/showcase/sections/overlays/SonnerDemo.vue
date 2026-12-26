<script setup lang="ts">
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import DemoRow from "@/features/showcase/DemoRow.vue";

import { failAfter, wait } from "./shared";

function showWithDescription() {
  toast("카드를 진행 중 칸으로 옮겼어요.", {
    description: "React 훅 정리 · 12월 7일 (월) 마감",
  });
}

function showError() {
  toast.error("저장하지 못했어요.", {
    description: "네트워크 연결을 확인하고 다시 시도해 주세요.",
  });
}

function showWarning() {
  toast.warning("마감이 2일 남았어요.", {
    description: "React 훅 정리 · D-2",
  });
}

function retrySave() {
  toast.promise(wait(1200), {
    loading: "다시 저장하는 중...",
    success: "카드를 저장했어요.",
    error: "저장하지 못했어요. 다시 시도해 주세요.",
  });
}

function showErrorWithRetry() {
  toast.error("저장하지 못했어요.", {
    description: "잠시 후 다시 시도해 주세요.",
    action: { label: "다시 시도", onClick: retrySave },
  });
}

function showDeleteWithUndo() {
  toast("카드를 삭제했어요.", {
    action: { label: "되돌리기", onClick: () => toast.success("카드를 되살렸어요.") },
  });
}

function mockSave(request: Promise<void>) {
  toast.promise(request, {
    loading: "저장 중...",
    success: "카드를 저장했어요.",
    error: "저장하지 못했어요. 다시 시도해 주세요.",
  });
}
</script>

<template>
  <DemoRow label="기본 · 설명 포함">
    <Button variant="outline" size="lg" @click="toast('카드를 보관했어요.')">기본 토스트 띄우기</Button>
    <Button variant="outline" size="lg" @click="showWithDescription">설명 포함 토스트 띄우기</Button>
  </DemoRow>
  <DemoRow label="success / error / warning / info">
    <Button variant="outline" size="lg" @click="toast.success('카드를 저장했어요.')">성공 알림 띄우기</Button>
    <Button variant="outline" size="lg" @click="showError">오류 알림 띄우기</Button>
    <Button variant="outline" size="lg" @click="showWarning">경고 알림 띄우기</Button>
    <Button variant="outline" size="lg" @click="toast.info('완료 칸 카드는 30일 뒤 자동으로 보관돼요.')">
      안내 알림 띄우기
    </Button>
  </DemoRow>
  <DemoRow label="행동 버튼 포함">
    <Button variant="outline" size="lg" @click="showErrorWithRetry">실패 + 다시 시도</Button>
    <Button variant="outline" size="lg" @click="showDeleteWithUndo">삭제 + 되돌리기</Button>
  </DemoRow>
  <DemoRow label="toast.promise (로딩 → 결과)">
    <Button variant="outline" size="lg" @click="mockSave(wait(1500))">저장 성공 흉내 내기</Button>
    <Button variant="outline" size="lg" @click="mockSave(failAfter(1500))">저장 실패 흉내 내기</Button>
  </DemoRow>
</template>
