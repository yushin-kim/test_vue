<script setup lang="ts">
import PrefsToolbar from "./PrefsToolbar.vue";
import RecordList from "./RecordList.vue";
import StudyPrefsProvider from "./StudyPrefsProvider.vue";

const tree = `StudyPrefsProvider          ← 값을 갖고 있음 (provide)
├─ PrefsToolbar             ← 꺼내서 바꿈 (inject)
└─ RecordList               ← showDone을 꺼냄
   └─ RecordDuration        ← unit을 꺼냄 (RecordList를 거치지 않음)`;
</script>

<template>
  <div class="space-y-4">
    <StudyPrefsProvider>
      <PrefsToolbar />
      <RecordList />
    </StudyPrefsProvider>
    <pre class="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">{{ tree }}</pre>
  </div>
</template>
