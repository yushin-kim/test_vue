<script setup lang="ts">
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import CourseListDemo from "@/features/learn/props/CourseListDemo.vue";
import LiftedStateDemo from "@/features/learn/props/LiftedStateDemo.vue";
import SlotDemo from "@/features/learn/props/SlotDemo.vue";

const goals = [
  "화면 조각을 컴포넌트로 만들고 `defineProps`로 값을 받아 다시 쓰기",
  "데이터는 부모 → 자식으로 내려가고(props), 바꾸고 싶다는 요청은 이벤트(`defineEmits`)로 올라온다는 것",
  "두 컴포넌트가 같은 값을 쓸 때 상태를 부모로 올리기, `<slot>`으로 안쪽 내용 받기",
];
const files = [
  "app/features/learn/props/CourseRow.vue",
  "app/features/learn/props/MinutesSlider.vue",
  "app/features/learn/props/LiftedStateDemo.vue",
  "app/features/learn/props/Panel.vue",
];
const tryThis = [
  "`CourseRow`에 `done?: boolean` props를 추가해, 끝낸 과목 제목에 취소선을 그어 보세요.",
  "예제 2에 하루 시간을 받아 ‘한 달 합계’를 보여 주는 자식을 하나 더 만들어 보세요. 상태는 추가하지 않아도 됩니다.",
  "`MinutesSlider`의 props와 emit을 `defineModel<number>()` 하나로 바꾸고, 부모에서는 `v-model`로 이어 보세요.",
];
</script>

<template>
  <LessonShell slug="props" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample title="예제 1. 같은 컴포넌트, 다른 props" description="CourseRow 하나를 세 번 썼습니다.">
      <CourseListDemo />
    </LessonExample>
    <LessonExample
      title="예제 2. 상태 끌어올리기"
      description="슬라이더와 문장이 부모의 minutes 상태 하나를 함께 씁니다."
    >
      <LiftedStateDemo />
    </LessonExample>
    <LessonExample title="예제 3. slot으로 틀 만들기" description="틀(Panel)은 같고 안쪽 내용만 다릅니다.">
      <SlotDemo />
    </LessonExample>
  </LessonShell>
</template>
