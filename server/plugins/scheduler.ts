import { closeDb } from "~~/server/db";
import { startScheduler, stopScheduler } from "~~/server/features/jobs/scheduler";

/**
 * Nitro(Nuxt 서버) 플러그인: 서버가 켜질 때 한 번 실행된다. 요청이 없어도 도는 일(주기 작업)을 여기서 시작한다.
 * Spring의 ApplicationRunner, Next.js의 instrumentation.ts와 비슷하다.
 */
export default defineNitroPlugin((nitro) => {
  // `nuxt build`에서 화면을 미리 만들 때는 켜지 않는다
  if (import.meta.prerender) return;

  nitro.hooks.hook("close", async () => {
    stopScheduler();
    await closeDb();
  });

  // 외부 cron만 쓰고 싶을 때
  if (process.env.JOB_SCHEDULER === "off") {
    console.log("[jobs] JOB_SCHEDULER=off: 스케줄러를 켜지 않았어요.");
    return;
  }
  // DB 설정이 없어도 화면 레슨은 볼 수 있어야 하므로, 오류를 내지 않고 넘어간다
  if (!process.env.DATABASE_URL) {
    console.warn("[jobs] DATABASE_URL이 없어서 스케줄러를 켜지 않았어요.");
    return;
  }
  startScheduler();
});
