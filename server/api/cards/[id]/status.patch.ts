import { changeStatusSchema } from "#shared/cards/schema";
import { firstError } from "#shared/memos/schema";
import { changeCardStatus } from "~~/server/features/cards/queries";

/** PATCH /api/cards/{id}/status { status } → 200 카드 / 400 / 404. 칸을 옮길 때 쓴다. */
export default defineEventHandler(async (event) => {
  const id = cardIdFrom(event);
  if (id === null) return badCardId(event);

  const parsed = changeStatusSchema.safeParse(await readJson(event));
  if (!parsed.success) return sendJsonError(event, 400, firstError(parsed.error));
  return (await changeCardStatus(id, parsed.data.status)) ?? cardNotFound(event);
});
