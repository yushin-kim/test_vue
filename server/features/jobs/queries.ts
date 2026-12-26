import { and, desc, eq, inArray, lt, lte, ne, notInArray, sql } from "drizzle-orm";

import { db } from "~~/server/db";
import { jobRuns, jobs } from "~~/server/db/schema";
import type { JobRun } from "~~/server/db/schema";

/** 주기 작업 DB 접근 함수 모음 (Repository) */

/** 지금부터 주기만큼 뒤. DB 시계를 기준으로 계산해 서버마다 시계가 달라도 어긋나지 않는다. */
const nextRunExpr = sql`now() + make_interval(secs => ${jobs.intervalSeconds})`;

/** 코드에 있는 작업을 DB에 등록한다. 이미 있으면 사용자가 바꾼 설정을 건드리지 않는다. */
export async function registerJobs(rows: { name: string; enabled: boolean; intervalSeconds: number }[]) {
  await db.insert(jobs).values(rows).onConflictDoNothing();
}

export async function listJobs() {
  return db.select().from(jobs);
}

/** 최근 실행 기록 */
export async function listRecentRuns(limit: number) {
  return db.select().from(jobRuns).orderBy(desc(jobRuns.id)).limit(limit);
}

/** 작업마다 가장 최근 실행 한 줄씩 (PostgreSQL의 DISTINCT ON) */
export async function listLastRuns() {
  return db.selectDistinctOn([jobRuns.jobName]).from(jobRuns).orderBy(jobRuns.jobName, desc(jobRuns.id));
}

/**
 * 실행할 때가 된 작업을 골라 "내가 맡았다"고 표시하고 이름을 돌려받는다.
 * 고르기(WHERE)와 표시(UPDATE)를 SQL 한 문장으로 하므로, 서버가 여러 대여도 한 대만 가져간다.
 */
export async function claimDueJobs(names: string[]) {
  const claimed = await db
    .update(jobs)
    .set({ nextRunAt: nextRunExpr })
    .where(and(eq(jobs.enabled, true), lte(jobs.nextRunAt, sql`now()`), inArray(jobs.name, names)))
    .returning({ name: jobs.name });
  return claimed.map((job) => job.name);
}

/** 실행 시작 기록. 같은 작업이 이미 실행 중이면 유니크 인덱스에 걸려 null을 돌려준다. */
export async function startRun(jobName: string, trigger: JobRun["trigger"]) {
  const [run] = await db.insert(jobRuns).values({ jobName, trigger }).onConflictDoNothing().returning();
  return run ?? null;
}

export async function finishRun(id: number, status: "success" | "failed", message: string) {
  const [run] = await db
    .update(jobRuns)
    .set({ status, message, finishedAt: sql`now()` })
    .where(and(eq(jobRuns.id, id), eq(jobRuns.status, "running")))
    .returning();
  return run ?? null;
}

/** 서버가 실행 도중 꺼지면 'running'이 영원히 남는다. 2분이 지난 것은 실패로 바꿔 다음 실행을 막지 않게 한다. */
export async function failStaleRuns() {
  await db
    .update(jobRuns)
    .set({ status: "failed", message: "끝났다는 기록이 없어 실패로 처리했어요.", finishedAt: sql`now()` })
    .where(and(eq(jobRuns.status, "running"), lt(jobRuns.startedAt, sql`now() - interval '2 minutes'`)));
}

/** 최근 keep개만 남기고 지운 개수를 돌려준다 */
export async function deleteOldRuns(keep: number) {
  const recent = db.select({ id: jobRuns.id }).from(jobRuns).orderBy(desc(jobRuns.id)).limit(keep);
  const deleted = await db
    .delete(jobRuns)
    .where(and(notInArray(jobRuns.id, recent), ne(jobRuns.status, "running")))
    .returning({ id: jobRuns.id });
  return deleted.length;
}

/** 켜면 바로 한 번 실행되도록 다음 실행 시각을 지금으로 당긴다 */
export async function setJobEnabled(name: string, enabled: boolean) {
  const [job] = await db
    .update(jobs)
    .set(enabled ? { enabled, nextRunAt: sql`now()` } : { enabled })
    .where(eq(jobs.name, name))
    .returning();
  return job ?? null;
}

export async function setJobInterval(name: string, intervalSeconds: number) {
  const [job] = await db
    .update(jobs)
    .set({ intervalSeconds, nextRunAt: sql`now() + make_interval(secs => ${intervalSeconds})` })
    .where(eq(jobs.name, name))
    .returning();
  return job ?? null;
}
