import { onMounted } from "vue";

import { seoulDay } from "#shared/cards/day";

/**
 * 한국 시간으로 오늘(YYYY-MM-DD). 서버가 정한 값을 브라우저가 이어받아, 자정 무렵에도 첫 화면이 서로 어긋나지 않는다.
 * 화면에 붙은 뒤에 다시 확인하므로, 켜 둔 채 날이 바뀌어도 다른 화면으로 옮기면 맞춰진다.
 */
export function useToday() {
  const today = useState("today", () => seoulDay(new Date()));
  onMounted(() => (today.value = seoulDay(new Date())));
  return today;
}
