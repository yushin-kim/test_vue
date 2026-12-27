import { insertSampleCards } from "~~/server/features/cards/queries";

/** POST /api/cards/samples → 204. 카드가 하나도 없을 때 예시 카드를 넣는다. */
export default defineEventHandler(async (event) => {
  if (isCrossSite(event)) return sendJsonError(event, 403, "다른 사이트에서 보낸 요청은 받지 않아요.");
  await insertSampleCards();
  return sendNoContent(event);
});
