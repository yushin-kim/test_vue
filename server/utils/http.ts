import type { H3Event } from "h3";

/** 오류 응답은 모두 { "error": "메시지" } 모양으로 보낸다 (test-react, test-spring과 같은 규칙) */
export function sendJsonError(event: H3Event, status: number, error: string) {
  setResponseStatus(event, status);
  return { error };
}

/** 요청 본문을 JSON으로 읽는다. JSON이 아니면 null → Zod 검사에서 400으로 걸러진다. */
export async function readJson(event: H3Event): Promise<unknown> {
  const text = await readRawBody(event).catch(() => null);
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/**
 * 다른 사이트의 화면이 보낸 요청인지 확인한다 (CSRF 방지). Next.js Server Action이 자동으로 해 주던 검사다.
 * 브라우저는 POST에 Origin 헤더를 붙이므로 우리 주소와 다르면 막는다. PowerShell 같은 도구는 Origin이 없어 통과한다.
 */
export function isCrossSite(event: H3Event) {
  const origin = getHeader(event, "origin");
  if (!origin) return false;
  try {
    return new URL(origin).host !== getRequestHost(event, { xForwardedHost: true });
  } catch {
    return true;
  }
}

export const errorMessage = (error: unknown) => (error instanceof Error ? error.message : String(error));

/** Drizzle은 원래 DB 오류를 cause에 담는다. 원인이 있으면 그쪽을 보여 준다. */
export function dbErrorMessage(error: unknown) {
  const cause = error instanceof Error ? error.cause : undefined;
  return cause instanceof Error && cause.message ? cause.message : errorMessage(error);
}
