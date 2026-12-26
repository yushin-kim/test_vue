import { listMemos } from "~~/server/features/memos/queries";

/** GET /api/memos → 200 [메모...] / 500 { error } */
export default defineEventHandler(async (event) => {
  try {
    return await listMemos();
  } catch (error) {
    console.error("[api/memos]", error);
    // 학습용이라 원인도 함께 보낸다. 실제 서비스에서는 내부 오류 내용을 밖으로 보내지 않는다.
    return sendJsonError(event, 500, dbErrorMessage(error));
  }
});
