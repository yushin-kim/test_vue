import { updateCardSchema } from "#shared/cards/schema";
import { firstError } from "#shared/memos/schema";
import { updateCard } from "~~/server/features/cards/queries";

/** PUT /api/cards/{id} { title, description?, tags?, dueDate? } → 200 카드 / 400 / 404. 상태는 바꾸지 않는다. */
export default defineEventHandler(async (event) => {
  const id = cardIdFrom(event);
  if (id === null) return badCardId(event);

  const parsed = updateCardSchema.safeParse(await readJson(event));
  if (!parsed.success) return sendJsonError(event, 400, firstError(parsed.error));
  return (await updateCard(id, parsed.data)) ?? cardNotFound(event);
});
