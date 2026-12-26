/** $fetch·useFetch가 던진 오류에서 서버가 보낸 { "error": "메시지" }를 꺼낸다. 없으면 fallback */
export function apiErrorMessage(error: unknown, fallback: string) {
  const message = (error as { data?: { error?: unknown } } | null | undefined)?.data?.error;
  return typeof message === "string" ? message : fallback;
}
