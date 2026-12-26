import { insertSampleMemos } from "~~/server/features/memos/queries";

/** POST /api/memos/samples → 204. 목록이 비었을 때 예시 메모 3개를 넣는다. */
export default defineEventHandler(async (event) => {
  if (isCrossSite(event)) return sendJsonError(event, 403, "다른 사이트에서 보낸 요청은 받지 않아요.");
  await insertSampleMemos();
  return sendNoContent(event);
});
