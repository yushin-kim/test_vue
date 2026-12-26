import { getMemo } from "~~/server/features/memos/queries";

/** GET /api/memos/{id} → 200 메모 / 400 / 404 */
export default defineEventHandler(async (event) => {
  const id = memoIdFrom(event);
  if (id === null) return badMemoId(event);
  return (await getMemo(id)) ?? memoNotFound(event);
});
