import { sql } from "drizzle-orm";
import { boolean, check, date, index, integer, pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

/**
 * Drizzle 테이블 정의. Spring의 @Entity에 해당한다.
 * 테이블의 주인은 test-react의 마이그레이션(test-react/drizzle/*.sql)이다. 여기는 같은 테이블을 쓰기 위한 복사본이므로,
 * 열을 바꿀 때는 test-react에서 `npm run db:generate` → `npm run db:migrate`를 실행한 뒤 이 파일을 맞춘다.
 */

/** 학습 페이지(DB 조회, DB CRUD, REST API 레슨)에서 쓰는 메모 */
export const memos = pgTable("memos", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(), // 1, 2, 3... 자동 증가
  title: text("title").notNull(),
  done: boolean("done").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()), // UPDATE 할 때 Drizzle이 현재 시각을 넣어 준다
});

/** SELECT 결과 한 줄의 타입: { id: number; title: string; done: boolean; createdAt: Date; updatedAt: Date } */
export type Memo = typeof memos.$inferSelect;

/**
 * StudyBoard 카드 (로드맵 F6). PLAN.md의 Card 모델을 DB로 옮긴 것.
 * 같은 DB를 쓰는 Spring 버전(d:\work\src\web\test-spring)도 이 테이블을 읽고 쓴다.
 * 스키마는 test-react의 Drizzle 마이그레이션이 정한다.
 */
export const cardStatuses = ["todo", "doing", "done"] as const;

export const cards = pgTable(
  "cards",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    title: text("title").notNull(),
    description: text("description"), // 없으면 null
    tags: text("tags")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`), // PostgreSQL 배열: 빈 배열이 기본값
    status: text("status", { enum: cardStatuses }).notNull().default("todo"),
    dueDate: date("due_date", { mode: "string" }), // 날짜만 "YYYY-MM-DD", 없으면 null
    completedAt: timestamp("completed_at", { withTimezone: true }), // done이 된 시각, 아니면 null
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  // TS의 enum 옵션은 타입만 막아 준다. DB에서도 다른 값이 못 들어오게 CHECK 제약을 건다.
  (t) => [check("cards_status_check", sql`${t.status} in ('todo', 'doing', 'done')`)],
);

export type Card = typeof cards.$inferSelect;

/**
 * 주기 작업 설정 (백그라운드 작업 레슨). 작업이 하는 일은 코드(server/features/jobs/definitions.ts)에 있고,
 * 켜짐 여부·주기·다음 실행 시각만 DB에 둔다. 그래서 서버를 다시 켜도 설정과 일정이 유지된다.
 */
export const jobs = pgTable(
  "jobs",
  {
    name: text("name").primaryKey(), // 예: "memo-stats"
    enabled: boolean("enabled").notNull().default(true),
    intervalSeconds: integer("interval_seconds").notNull(),
    nextRunAt: timestamp("next_run_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [check("jobs_interval_check", sql`${t.intervalSeconds} >= 10`)],
);

export type Job = typeof jobs.$inferSelect;

export const jobTriggers = ["schedule", "manual", "cron"] as const;
export const jobRunStatuses = ["running", "success", "failed"] as const;

/** 작업 실행 기록. 한 번 실행할 때마다 한 줄이 쌓인다. */
export const jobRuns = pgTable(
  "job_runs",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    jobName: text("job_name")
      .notNull()
      .references(() => jobs.name, { onDelete: "cascade" }),
    trigger: text("trigger", { enum: jobTriggers }).notNull(), // 누가 실행했나: 스케줄러 / 버튼 / 외부 cron
    status: text("status", { enum: jobRunStatuses }).notNull().default("running"),
    message: text("message"), // 결과 요약 또는 오류 내용
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    finishedAt: timestamp("finished_at", { withTimezone: true }), // 실행 중이면 null
  },
  (t) => [
    check("job_runs_trigger_check", sql`${t.trigger} in ('schedule', 'manual', 'cron')`),
    check("job_runs_status_check", sql`${t.status} in ('running', 'success', 'failed')`),
    index("job_runs_job_name_id_idx").on(t.jobName, t.id),
    // 부분 유니크 인덱스: 같은 작업의 'running' 줄은 하나만 허용한다 → 겹쳐 실행되는 것을 DB가 막아 준다
    uniqueIndex("job_runs_one_running_idx")
      .on(t.jobName)
      .where(sql`${t.status} = 'running'`),
  ],
);

export type JobRun = typeof jobRuns.$inferSelect;
