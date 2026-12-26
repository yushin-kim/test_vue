import { firstError, updateMemoSchema } from "#shared/memos/schema";
import { updateMemo } from "~~/server/features/memos/queries";

/** PATCH /api/memos/{id} { "title"?: "...", "done"?: true } → 200 메모 / 400 / 404 */
export default defineEventHandler(async (event) => {
  const id = memoIdFrom(event);
  if (id === null) return badMemoId(event);

  const parsed = updateMemoSchema.safeParse(await readJson(event));
  if (!parsed.success) return sendJsonError(event, 400, firstError(parsed.error));
  return (await updateMemo(id, parsed.data)) ?? memoNotFound(event);
});
