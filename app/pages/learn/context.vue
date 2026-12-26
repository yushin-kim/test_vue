<script setup lang="ts">
import StudyPrefsDemo from "@/features/learn/context/StudyPrefsDemo.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

const goals = [
  "여러 단계를 거쳐 props를 넘기지 않고, 필요한 곳에서 값을 바로 꺼내 쓰기",
  "열쇠(`InjectionKey`) 만들기 → 위에서 `provide` → 아래에서 `inject`, 세 단계",
  "provide가 어울리는 값(테마, 언어, 로그인 사용자)과 props로 충분한 값 구별하기",
];
const files = [
  "app/features/learn/context/study-prefs.ts",
  "app/features/learn/context/StudyPrefsProvider.vue",
  "app/features/learn/context/PrefsToolbar.vue",
  "app/features/learn/context/RecordDuration.vue",
];
const tryThis = [
  "‘글자 크게 보기’ 설정을 추가하고 목록에 적용해 보세요.",
  "`StudyPrefsDemo`에서 `<StudyPrefsProvider>`를 지우고 어떤 오류가 나오는지 확인해 보세요.",
  "이 앱의 사이드바도 provide / inject로 열림 상태를 나눠 씁니다. `app/layouts/default.vue`에서 `SidebarProvider`가 어디를 감싸는지 찾아보세요.",
];
</script>

<template>
  <LessonShell slug="context" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제. 보기 설정 공유하기"
      description="위쪽 도구 모음에서 바꾼 설정을, 목록 안쪽 깊은 곳의 RecordDuration 컴포넌트가 바로 읽습니다."
    >
      <StudyPrefsDemo />
    </LessonExample>
  </LessonShell>
</template>
