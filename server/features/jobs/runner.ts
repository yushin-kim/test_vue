import type { JobRun } from "~~/server/db/schema";

import { findJob, jobDefinitions } from "./definitions";
import { finishRun, registerJobs, startRun } from "./queries";

/** 코드의 작업 목록을 DB에 맞춘다. 스케줄러가 꺼져 있어도 동작하도록 실행·조회 전에 부른다. */
export async function syncJobs() {
  await registerJobs(
    jobDefinitions.map((job) => ({
      name: job.name,
      enabled: job.enabledByDefault,
      intervalSeconds: job.defaultIntervalSeconds,
    })),
  );
}

export type RunOutcome = { kind: "finished"; run: JobRun } | { kind: "already-running" } | { kind: "unknown-job" };

/**
 * 작업 하나를 실행하고 기록을 남긴다. 스케줄러, "지금 실행" 버튼, 외부 cron이 모두 이 함수를 부른다.
 * 작업이 실패해도 오류를 밖으로 던지지 않고 기록(failed)으로 남긴다. 작업 하나 때문에 서버가 멈추면 안 된다.
 */
export async function runJob(name: string, trigger: JobRun["trigger"]): Promise<RunOutcome> {
  const job = findJob(name);
  if (!job) return { kind: "unknown-job" };

  const started = await startRun(name, trigger);
  if (!started) return { kind: "already-running" };

  let status: "success" | "failed";
  let message: string;
  try {
    message = await job.run();
    status = "success";
  } catch (error) {
    message = error instanceof Error ? error.message : String(error);
    status = "failed";
    console.error(`[jobs] ${name} 실패:`, error);
  }

  const run = await finishRun(started.id, status, message);
  return { kind: "finished", run: run ?? started };
}
