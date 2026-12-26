import { deleteMemo } from "~~/server/features/memos/queries";

/** DELETE /api/memos/{id} → 204 (본문 없음) / 400 / 404 */
export default defineEventHandler(async (event) => {
  const id = memoIdFrom(event);
  if (id === null) return badMemoId(event);
  return (await deleteMemo(id)) ? sendNoContent(event) : memoNotFound(event);
});
