<script setup lang="ts">
import { studyPrefsKey } from "./study-prefs";

/** 2. 값을 내려 주는 쪽. 이 안에 있는 컴포넌트는 깊이에 상관없이 값을 꺼내 쓸 수 있다. */
const unit = ref<"minutes" | "hours">("minutes");
const showDone = ref(true);

// ref를 그대로(.value 없이) 넘겨야, 값이 바뀔 때 꺼내 쓴 쪽의 화면도 바뀐다
provide(studyPrefsKey, { unit, showDone });
</script>

<template>
  <slot />
</template>
