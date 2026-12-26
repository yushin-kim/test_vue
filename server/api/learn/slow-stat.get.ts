/** 일부러 느리게 답하는 API. Suspense 레슨에서 준비된 순서대로 나타나는 모습을 보는 데 쓴다. */
const stats: Record<string, { label: string; value: string; ms: number }> = {
  today: { label: "오늘 학습", value: "45분", ms: 500 },
  week: { label: "이번 주", value: "5시간", ms: 1500 },
  month: { label: "이번 달", value: "21시간", ms: 2500 },
};

export default defineEventHandler(async (event) => {
  // 기다리는 시간은 서버가 정한다. 주소로 받으면 누구나 서버를 오래 붙잡아 둘 수 있다.
  const stat = stats[String(getQuery(event).name)];
  if (!stat) return sendJsonError(event, 404, "없는 통계예요.");
  await new Promise((resolve) => setTimeout(resolve, stat.ms));
  setResponseHeader(event, "cache-control", "no-store");
  return stat;
});
