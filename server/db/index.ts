// server/ 폴더의 코드는 브라우저 번들에 들어가지 않는다 (Nuxt가 app/에서 import하면 막아 준다)
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

type Db = PostgresJsDatabase<typeof schema>;

let client: ReturnType<typeof postgres> | undefined;
let instance: Db | undefined;

/** 처음 쓸 때 한 번만 연결한다. DATABASE_URL이 없어도 DB를 안 쓰는 화면은 열린다. */
function getDb(): Db {
  if (instance) return instance;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL이 없어요. 프로젝트 루트의 .env를 확인해 주세요. (docs/DEV_ENV.md 참고)");
  client = postgres(url, { max: 5 });
  instance = drizzle(client, { schema });
  return instance;
}

/** db.select()처럼 바로 쓸 수 있게, 접근하는 순간 실제 연결 객체로 넘긴다 */
export const db = new Proxy({} as Db, {
  get(_target, key) {
    const target = getDb();
    const value = Reflect.get(target, key, target);
    return typeof value === "function" ? value.bind(target) : value;
  },
});

/** 서버가 꺼지거나 개발 서버가 코드를 다시 불러올 때 연결을 닫는다 */
export async function closeDb() {
  await client?.end({ timeout: 5 });
  client = undefined;
  instance = undefined;
}
