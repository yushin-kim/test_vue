import { desc, eq } from "drizzle-orm";

import { db } from "~~/server/db";
import { memos } from "~~/server/db/schema";

/**
 * 메모 DB 접근 함수 모음. Spring의 Repository에 해당한다.
 * server/api 아래의 핸들러가 모두 이 함수들을 불러 쓴다. 화면(Vue)은 API를 거쳐서만 DB에 닿는다.
 */

/** 목록 쿼리. toSQL()로 실제 SQL을 볼 수 있게 쿼리 객체를 따로 만든다. */
export function listMemosQuery() {
  return db.select().from(memos).orderBy(desc(memos.id));
}

export async function listMemos() {
  return listMemosQuery();
}

export async function getMemo(id: number) {
  const [memo] = await db.select().from(memos).where(eq(memos.id, id));
  return memo ?? null;
}

export async function createMemo(title: string) {
  // returning(): INSERT한 행을 바로 돌려받는다 (PostgreSQL의 RETURNING *)
  const [memo] = await db.insert(memos).values({ title }).returning();
  return memo;
}

export async function updateMemo(id: number, changes: { title?: string; done?: boolean }) {
  const [memo] = await db.update(memos).set(changes).where(eq(memos.id, id)).returning();
  return memo ?? null; // 없는 id면 null
}

export async function deleteMemo(id: number) {
  const deleted = await db.delete(memos).where(eq(memos.id, id)).returning({ id: memos.id });
  return deleted.length > 0; // 지웠으면 true
}

export async function insertSampleMemos() {
  await db
    .insert(memos)
    .values([
      { title: "useState 복습하기", done: true },
      { title: "Drizzle 스키마 읽어 보기" },
      { title: "REST API로 메모 추가해 보기" },
    ]);
}
