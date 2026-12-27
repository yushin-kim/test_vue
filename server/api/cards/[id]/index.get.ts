import { getCard } from "~~/server/features/cards/queries";

/** GET /api/cards/{id} → 200 카드 / 400 / 404 */
export default defineEventHandler(async (event) => {
  const id = cardIdFrom(event);
  if (id === null) return badCardId(event);
  return (await getCard(id)) ?? cardNotFound(event);
});
