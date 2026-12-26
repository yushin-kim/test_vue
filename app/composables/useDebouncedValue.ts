import { onWatcherCleanup, readonly, ref, toValue, watch, type MaybeRefOrGetter, type Ref } from "vue";

/** 값이 delayMs 동안 더 바뀌지 않으면 그때 새 값을 돌려준다. 입력이 멈춘 뒤에만 검색·저장할 때 쓴다. */
export function useDebouncedValue<T>(source: MaybeRefOrGetter<T>, delayMs: number) {
  const debounced = ref(toValue(source)) as Ref<T>;

  watch(
    () => toValue(source),
    (value) => {
      const timer = setTimeout(() => (debounced.value = value), delayMs);
      onWatcherCleanup(() => clearTimeout(timer)); // 시간이 되기 전에 값이 또 바뀌면 이전 예약을 취소한다
    },
  );
  return readonly(debounced) as Readonly<Ref<T>>;
}
