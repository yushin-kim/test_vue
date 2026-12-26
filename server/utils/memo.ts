import type { H3Event } from "h3";

import { memoIdSchema } from "#shared/memos/schema";

/** 주소의 [id]를 숫자로 바꾼다. 1 이상의 정수가 아니면 null */
export function memoIdFrom(event: H3Event) {
  const parsed = memoIdSchema.safeParse(getRouterParam(event, "id"));
  return parsed.success ? parsed.data : null;
}

export const badMemoId = (event: H3Event) => sendJsonError(event, 400, "id는 1 이상의 숫자여야 해요.");
export const memoNotFound = (event: H3Event) => sendJsonError(event, 404, "메모를 찾지 못했어요.");
