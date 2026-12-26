import { jobDefinitions } from "./definitions";
import { claimDueJobs, failStaleRuns } from "./queries";
import { runJob, syncJobs } from "./runner";

/**
 * 서버 안에서 도는 작은 스케줄러. Spring의 @EnableScheduling과 같은 역할.
 *
 *   5초마다: 실행할 때가 된 작업이 있나? → 있으면 맡아서(claim) 실행 → 다시 5초 대기
 *
 * 작업마다 타이머를 따로 두지 않고 DB의 next_run_at을 본다. 그래서 화면에서 주기를 바꾸면 바로 반영되고,
 * 서버를 다시 켜도 일정이 이어진다.
 */
export const TICK_MS = 5000;

type SchedulerState = {
  timer: ReturnType<typeof setTimeout> | null;
  startedAt: Date;
  lastTickAt: Date | null;
  ticks: number;
  lastError: string | null;
};

// 개발 서버가 코드를 다시 불러와도 이전 타이머를 찾아 멈출 수 있게 전역에 둔다.
const globalForJobs = globalThis as unknown as { jobScheduler?: SchedulerState };

async function tick(state: SchedulerState) {
  try {
    await syncJobs();
    await failStaleRuns();
    const due = await claimDueJobs(jobDefinitions.map((job) => job.name));
    for (const name of due) {
      // 기다리지 않는다(await 없음): 오래 걸리는 작업 하나가 다른 작업까지 늦추지 않게
      runJob(name, "schedule").catch((error) => console.error(`[jobs] ${name} 기록 실패:`, error));
    }
    if (state.lastError) console.log("[jobs] 스케줄러가 다시 동작해요.");
    state.lastError = null;
  } catch (error) {
    // DB가 꺼져 있어도 스케줄러는 살아 있다가, DB가 돌아오면 이어서 동작한다. 같은 오류를 5초마다 찍지는 않는다.
    const message = error instanceof Error ? error.message : String(error);
    if (!state.lastError) console.error("[jobs] DB에 접근하지 못했어요. 5초마다 다시 시도해요.", error);
    state.lastError = message;
  }
  state.lastTickAt = new Date();
  state.ticks += 1;
}

/** 서버가 켜질 때 server/plugins/scheduler.ts가 한 번 부른다 */
export function startScheduler() {
  // 이미 돌고 있으면(개발 서버가 코드를 다시 불러온 경우) 이전 것을 멈추고 새 코드로 바꾼다
  stopScheduler();

  const state: SchedulerState = { timer: null, startedAt: new Date(), lastTickAt: null, ticks: 0, lastError: null };
  globalForJobs.jobScheduler = state;

  // setInterval 대신 "끝나면 다시 예약": 한 번의 확인이 5초를 넘겨도 겹치지 않는다
  const loop = async () => {
    await tick(state);
    if (globalForJobs.jobScheduler !== state) return; // 그사이 멈췄거나 새 스케줄러로 바뀜
    state.timer = setTimeout(loop, TICK_MS);
    state.timer.unref(); // 이 타이머 때문에 서버가 안 꺼지는 일이 없게
  };
  void loop();
  console.log(`[jobs] 스케줄러 시작: ${TICK_MS / 1000}초마다 확인`);
}

export function stopScheduler() {
  if (globalForJobs.jobScheduler?.timer) clearTimeout(globalForJobs.jobScheduler.timer);
  globalForJobs.jobScheduler = undefined;
}

export function getSchedulerStatus() {
  const state = globalForJobs.jobScheduler;
  if (!state) return { running: false as const };
  const { startedAt, lastTickAt, ticks, lastError } = state;
  return { running: true as const, startedAt, lastTickAt, ticks, lastError, tickMs: TICK_MS };
}
