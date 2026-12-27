import { createCardSchema } from "#shared/cards/schema";
import { firstError } from "#shared/memos/schema";
import { createCard } from "~~/server/features/cards/queries";

/** POST /api/cards { title, description?, tags?, status?, dueDate? } → 201 카드 + Location / 400 / 403 */
export default defineEventHandler(async (event) => {
  if (isCrossSite(event)) return sendJsonError(event, 403, "다른 사이트에서 보낸 요청은 받지 않아요.");
  const parsed = createCardSchema.safeParse(await readJson(event));
  if (!parsed.success) return sendJsonError(event, 400, firstError(parsed.error));

  const card = await createCard(parsed.data);
  setResponseStatus(event, 201);
  setHeader(event, "Location", `/api/cards/${card.id}`);
  return card;
});
