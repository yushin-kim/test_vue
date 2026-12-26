import { createMemoSchema, firstError } from "#shared/memos/schema";
import { createMemo } from "~~/server/features/memos/queries";

/** POST /api/memos { "title": "..." } → 201 메모 + Location / 400 */
export default defineEventHandler(async (event) => {
  if (isCrossSite(event)) return sendJsonError(event, 403, "다른 사이트에서 보낸 요청은 받지 않아요.");
  const parsed = createMemoSchema.safeParse(await readJson(event));
  if (!parsed.success) return sendJsonError(event, 400, firstError(parsed.error));

  const memo = await createMemo(parsed.data.title);
  setResponseStatus(event, 201);
  setHeader(event, "Location", `/api/memos/${memo!.id}`);
  return memo;
});
