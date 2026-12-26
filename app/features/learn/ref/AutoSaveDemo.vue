<script setup lang="ts">
import { Textarea } from "@/components/ui/textarea";

/** 예제 2. 화면에 보일 필요가 없는 값(타이머 번호) 기억하기 */
const text = ref("");
const status = ref("입력을 멈추면 1초 뒤에 저장해요.");
const saveCount = ref(0);

// 타이머 번호는 화면에 보이지 않으므로 ref로 만들 필요가 없다.
// <script setup>은 컴포넌트마다 한 번만 실행되므로 일반 변수도 값이 그대로 남아 있다.
let timer: ReturnType<typeof setTimeout> | undefined;

watch(text, (next) => {
  status.value = "입력 중...";
  clearTimeout(timer); // 이전 예약 취소
  timer = setTimeout(() => {
    status.value = `저장했어요: ${next.length}자`;
    saveCount.value++;
  }, 1000);
});

// 화면을 떠나면 예약해 둔 저장을 취소한다
onUnmounted(() => clearTimeout(timer));
</script>

<template>
  <div class="space-y-2">
    <Textarea v-model="text" aria-label="자동 저장 메모" placeholder="여러 글자를 빠르게 입력해 보세요." />
    <p role="status" class="text-sm text-muted-foreground tabular-nums">{{ status }} · 저장 횟수 {{ saveCount }}번</p>
  </div>
</template>
