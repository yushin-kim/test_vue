<script setup lang="ts">
const props = defineProps<{ room: string }>();
const emit = defineEmits<{ log: [text: string] }>();

/** 채팅 서버 연결을 흉내 낸다. 연결하면 끊는 함수를 돌려준다. */
function connect(room: string) {
  const timer = setTimeout(() => emit("log", `${room} 방에 연결했어요`), 300);
  return () => {
    clearTimeout(timer);
    emit("log", `${room} 방 연결을 끊었어요`);
  };
}

watch(
  () => props.room, // props는 함수로 감싸서 넘겨야 바뀌는 것을 알아챈다
  (room) => {
    const disconnect = connect(room);
    onWatcherCleanup(disconnect); // room이 바뀌면: 이전 방 끊기 → 새 방 연결
  },
  { immediate: true }, // 처음 나타났을 때도 한 번 실행
);
</script>

<template>
  <p class="text-sm">지금 있는 방: {{ room }}</p>
</template>
