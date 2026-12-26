import { listMemosQuery } from "~~/server/features/memos/queries";

/** GET /api/learn/memo-sql → DB에 보내지 않고 Drizzle이 만들 SQL 문자열만 꺼낸다 (DB 조회 레슨용) */
export default defineEventHandler(() => ({ sql: listMemosQuery().toSQL().sql }));
