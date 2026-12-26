import { onMounted, onUnmounted, readonly, ref, shallowRef } from "vue";

/**
 * 같은 주소를 intervalMs마다 다시 읽는다(폴링). 백그라운드에서 바뀌는 데이터를 화면에 맞출 때 쓴다.
 * - 응답이 온 뒤에 다음 요청을 예약해서, 서버가 느려도 요청이 쌓이지 않는다
 * - 탭이 가려져 있으면 쉬고, 다시 보이면 바로 읽는다
 */
export function usePolling<T>(url: string, intervalMs: number) {
  const data = shallowRef<T | null>(null); // 통째로 갈아 끼우는 데이터라 깊은 곳까지 감시할 필요가 없다
  const error = ref<string | null>(null);

  // 화면에 보이지 않는 값은 ref가 아닌 일반 변수로 둔다. setup은 한 번만 실행되므로 값이 유지된다.
  let latest = 0;
  let stopped = false;
  let busy = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  /** 지금 바로 한 번 읽는다 */
  async function refresh() {
    const id = ++latest;
    let result: { data: T } | { error: string };
    try {
      const res = await fetch(url, { cache: "no-store" });
      const body = await res.json();
      result = res.ok ? { data: body as T } : { error: body.error ?? `불러오지 못했어요. (HTTP ${res.status})` };
    } catch {
      result = { error: "서버에 연결하지 못했어요. 개발 서버가 켜져 있는지 확인해 주세요." };
    }
    if (id !== latest) return; // 더 나중에 보낸 요청이 있으면 이 응답은 낡은 것
    if ("data" in result) {
      data.value = result.data;
      error.value = null;
    } else {
      error.value = result.error; // 이전 data는 지우지 않는다. 잠깐 끊겨도 보던 내용이 남아 있게
    }
  }

  async function loop() {
    busy = true;
    if (document.visibilityState === "visible") await refresh();
    busy = false;
    if (!stopped) timer = setTimeout(loop, intervalMs);
  }

  function handleVisibility() {
    if (document.visibilityState !== "visible" || busy) return;
    clearTimeout(timer);
    void loop();
  }

  onMounted(() => {
    void loop();
    document.addEventListener("visibilitychange", handleVisibility);
  });
  onUnmounted(() => {
    stopped = true;
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", handleVisibility);
  });

  return { data, error: readonly(error), refresh };
}
