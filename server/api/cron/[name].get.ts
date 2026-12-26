import { createHash, timingSafeEqual } from "node:crypto";

import { runJob, syncJobs } from "~~/server/features/jobs/runner";

/** 앞 글자부터 차례로 비교하면 걸린 시간으로 비밀 값을 추측할 수 있어, 항상 같은 시간이 걸리게 비교한다 */
function sameSecret(a: string, b: string) {
  const hash = (v: string) => createHash("sha256").update(v).digest();
  return timingSafeEqual(hash(a), hash(b));
}

/**
 * GET /api/cron/{작업 이름} : 외부 스케줄러(Vercel Cron, Windows 작업 스케줄러 등)가 부르는 주소
 *   헤더: Authorization: Bearer <CRON_SECRET>
 *   → 200 실행 기록 / 401 비밀 값 틀림 / 404 없는 작업 / 409 이미 실행 중 / 500 작업 실패 / 503 CRON_SECRET 미설정
 *
 * 원래 GET은 데이터를 바꾸지 않는 것이 규칙이지만, Vercel Cron이 GET으로만 부르기 때문에 맞췄다.
 * 대신 비밀 값이 없으면 아무 일도 하지 않으므로 링크를 눌러서 실행되는 일은 없다.
 */
export default defineEventHandler(async (event) => {
  const secret = process.env.CRON_SECRET;
  // 설정을 잊었을 때 누구나 실행할 수 있게 열어 두지 않고 닫아 둔다
  if (!secret) return sendJsonError(event, 503, "서버에 CRON_SECRET이 설정되지 않았어요.");
  if (!sameSecret(getHeader(event, "authorization") ?? "", `Bearer ${secret}`)) {
    return sendJsonError(event, 401, "비밀 값이 맞지 않아요.");
  }

  await syncJobs();
  const outcome = await runJob(getRouterParam(event, "name") ?? "", "cron");
  switch (outcome.kind) {
    case "unknown-job":
      return sendJsonError(event, 404, "없는 작업이에요.");
    case "already-running":
      return sendJsonError(event, 409, "이미 실행 중이에요.");
    case "finished":
      // 실패를 500으로 알려야 외부 스케줄러가 실패로 기록하고 알림을 보낼 수 있다
      if (outcome.run.status === "failed") setResponseStatus(event, 500);
      return outcome.run;
  }
});
