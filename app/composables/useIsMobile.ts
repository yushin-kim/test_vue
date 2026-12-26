import { onMounted, onUnmounted, readonly, ref } from "vue";

const MOBILE_BREAKPOINT = 768;

/** 브라우저의 media query를 구독한다. 서버는 화면 폭을 모르므로 false로 시작하고, 화면에 붙은 뒤 맞춘다. */
export function useIsMobile() {
  const isMobile = ref(false);
  let query: MediaQueryList | undefined;
  const update = () => (isMobile.value = query?.matches ?? false);

  onMounted(() => {
    query = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    update();
    query.addEventListener("change", update);
  });
  onUnmounted(() => query?.removeEventListener("change", update));

  return readonly(isMobile);
}
