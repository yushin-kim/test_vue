import type { H3Event } from "h3";

import { cardIdSchema } from "#shared/cards/schema";

/** 주소의 [id]를 숫자로 바꾼다. 1 이상의 정수가 아니면 null */
export function cardIdFrom(event: H3Event) {
  const parsed = cardIdSchema.safeParse(getRouterParam(event, "id"));
  return parsed.success ? parsed.data : null;
}

export const badCardId = (event: H3Event) => sendJsonError(event, 400, "id는 1 이상의 숫자여야 해요.");
export const cardNotFound = (event: H3Event) => sendJsonError(event, 404, "카드를 찾지 못했어요.");
