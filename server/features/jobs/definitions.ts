import { and, count, isNotNull, ne, sql } from "drizzle-orm";

import { db } from "~~/server/db";
import { cards, memos } from "~~/server/db/schema";

import { deleteOldRuns } from "./queries";

/**
 * 주기 작업 목록. Spring의 @Scheduled 메서드 모음에 해당한다.
 * 새 작업은 여기에 하나 추가하면 된다. run()은 결과 요약 문장을 돌려주고, 실패하면 오류를 던진다.
 *
 * 작업은 같은 일을 두 번 해도 문제가 없게(멱등하게) 만든다. 서버가 중간에 꺼지면 다시 실행될 수 있기 때문이다.
 */
export type JobDefinition = {
  name: string;
  title: string;
  description: string;
  defaultIntervalSeconds: number;
  /** 처음 등록될 때 켜 둘지. 이후에는 DB 값이 기준이다. */
  enabledByDefault: boolean;
  run: () => Promise<string>;
};

/** 실행 기록을 몇 줄까지 남길지 */
const KEEP_RUNS = 200;

export const jobDefinitions: JobDefinition[] = [
  {
    name: "memo-stats",
    title: "메모 집계",
    description: "메모가 몇 개이고 몇 개를 끝냈는지 셉니다.",
    defaultIntervalSeconds: 60,
    enabledByDefault: true,
    async run() {
      const [row] = await db
        .select({ total: count(), done: sql<number>`count(*) filter (where ${memos.done})`.mapWith(Number) })
        .from(memos);
      return `메모 ${row!.total}개 중 ${row!.done}개 완료`;
    },
  },
  {
    name: "due-check",
    title: "마감 확인",
    description: "이틀 안에 마감인 카드와 마감이 지난 카드를 찾습니다.",
    defaultIntervalSeconds: 300,
    enabledByDefault: true,
    async run() {
      // 서버 시간대에 따라 날짜가 달라지지 않도록 한국 날짜를 DB에서 계산한다
      const today = sql`(now() at time zone 'Asia/Seoul')::date`;
      const [row] = await db
        .select({
          soon: sql<number>`count(*) filter (where ${cards.dueDate} between ${today} and ${today} + 2)`.mapWith(Number),
          overdue: sql<number>`count(*) filter (where ${cards.dueDate} < ${today})`.mapWith(Number),
        })
        .from(cards)
        .where(and(ne(cards.status, "done"), isNotNull(cards.dueDate)));
      return `마감 임박 ${row!.soon}개, 마감 지남 ${row!.overdue}개`;
    },
  },
  {
    name: "cleanup-runs",
    title: "실행 기록 정리",
    description: `실행 기록을 최근 ${KEEP_RUNS}개만 남기고 지웁니다.`,
    defaultIntervalSeconds: 3600,
    enabledByDefault: true,
    async run() {
      const deleted = await deleteOldRuns(KEEP_RUNS);
      return deleted === 0 ? "지울 기록이 없었어요" : `오래된 기록 ${deleted}개 삭제`;
    },
  },
  {
    name: "unstable",
    title: "가끔 실패하는 작업",
    description: "3초 걸리고 절반은 실패합니다. 실행 중 표시와 실패 기록을 보는 연습용입니다.",
    defaultIntervalSeconds: 30,
    enabledByDefault: false,
    async run() {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      if (Math.random() < 0.5) throw new Error("외부 서버가 응답하지 않았어요. (연습용 오류)");
      return "이번에는 성공했어요";
    },
  },
];

export const findJob = (name: string) => jobDefinitions.find((job) => job.name === name);
