import { cardFilterSchema } from "#shared/cards/schema";
import { firstError } from "#shared/memos/schema";
import { listCards } from "~~/server/features/cards/queries";

/** GET /api/cards?status=&tag=&q= → 200 [카드...] / 400 / 500 { error } */
export default defineEventHandler(async (event) => {
  const parsed = cardFilterSchema.safeParse(getQuery(event));
  if (!parsed.success) return sendJsonError(event, 400, firstError(parsed.error));
  try {
    return await listCards(parsed.data);
  } catch (error) {
    console.error("[api/cards]", error);
    // 학습용이라 원인도 함께 보낸다. 실제 서비스에서는 내부 오류 내용을 밖으로 보내지 않는다.
    return sendJsonError(event, 500, dbErrorMessage(error));
  }
});
