import { jobNameSchema } from "#shared/jobs/schema";
import { runJob, syncJobs } from "~~/server/features/jobs/runner";

/** POST /api/jobs/{name}/run : "지금 실행" 버튼 → 200 실행 기록(실패도 기록으로 돌려줌) / 404 / 409 이미 실행 중 */
export default defineEventHandler(async (event) => {
  if (isCrossSite(event)) return sendJsonError(event, 403, "다른 사이트에서 보낸 요청은 받지 않아요.");

  const name = jobNameSchema.safeParse(getRouterParam(event, "name"));
  if (!name.success) return sendJsonError(event, 404, "작업을 찾지 못했어요.");

  await syncJobs();
  const outcome = await runJob(name.data, "manual");
  switch (outcome.kind) {
    case "unknown-job":
      return sendJsonError(event, 404, "작업을 찾지 못했어요.");
    case "already-running":
      return sendJsonError(event, 409, "이미 실행 중이에요. 끝난 뒤 다시 눌러 주세요.");
    case "finished":
      return outcome.run;
  }
});
