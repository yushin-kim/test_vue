import { jobDefinitions } from "~~/server/features/jobs/definitions";
import { listJobs, listLastRuns, listRecentRuns } from "~~/server/features/jobs/queries";
import { syncJobs } from "~~/server/features/jobs/runner";
import { getSchedulerStatus } from "~~/server/features/jobs/scheduler";

/**
 * GET /api/jobs → 200 스케줄러 상태 + 작업 목록 + 최근 실행 기록 / 503 DB 오류
 * 작업 관리 화면이 몇 초마다 다시 부른다(폴링).
 */
export default defineEventHandler(async (event) => {
  try {
    await syncJobs();
    // 서로 기다릴 필요가 없는 조회는 동시에 보낸다
    const [settings, lastRuns, runs] = await Promise.all([listJobs(), listLastRuns(), listRecentRuns(15)]);

    // 코드의 정의(제목·설명) + DB의 설정(주기·켜짐) + 마지막 실행을 한 덩어리로 합친다
    const jobs = jobDefinitions.flatMap(({ name, title, description }) => {
      const setting = settings.find((s) => s.name === name);
      if (!setting) return [];
      return [{ ...setting, title, description, lastRun: lastRuns.find((r) => r.jobName === name) ?? null }];
    });

    return { now: new Date(), scheduler: getSchedulerStatus(), jobs, runs };
  } catch (error) {
    console.error("[api/jobs]", error);
    return sendJsonError(
      event,
      503,
      "작업 정보를 읽지 못했어요. PostgreSQL이 켜져 있는지, test-react에서 npm run db:migrate를 실행했는지 확인해 주세요.",
    );
  }
});
