import { deleteCard } from "~~/server/features/cards/queries";

/** DELETE /api/cards/{id} → 204 (본문 없음) / 400 / 404 */
export default defineEventHandler(async (event) => {
  const id = cardIdFrom(event);
  if (id === null) return badCardId(event);
  return (await deleteCard(id)) ? sendNoContent(event) : cardNotFound(event);
});
