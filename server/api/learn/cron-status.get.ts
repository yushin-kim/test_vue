import { jobDefinitions } from "~~/server/features/jobs/definitions";

/** GET /api/learn/cron-status : 비밀 값을 설정했는지만 알려 준다. 비밀 값 자체는 절대 화면으로 보내지 않는다. */
export default defineEventHandler(() => ({
  ready: Boolean(process.env.CRON_SECRET),
  jobs: jobDefinitions.map(({ name, title }) => ({ name, title })),
}));
