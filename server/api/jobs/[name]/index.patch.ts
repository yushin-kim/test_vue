import { z } from "zod";

import { intervalSchema, jobNameSchema } from "#shared/jobs/schema";
import { firstError } from "#shared/memos/schema";
import { setJobEnabled, setJobInterval } from "~~/server/features/jobs/queries";

const bodySchema = z
  .object({ enabled: z.boolean().optional(), intervalSeconds: intervalSchema.optional() })
  .refine((v) => v.enabled !== undefined || v.intervalSeconds !== undefined, "바꿀 값을 하나 이상 보내 주세요.");

/**
 * PATCH /api/jobs/{name} { "enabled"?: true, "intervalSeconds"?: 60 } → 200 설정 / 400 / 404
 * 실제 서비스라면 관리자 로그인 확인이 반드시 필요하다. (로그인은 로드맵 F9)
 */
export default defineEventHandler(async (event) => {
  if (isCrossSite(event)) return sendJsonError(event, 403, "다른 사이트에서 보낸 요청은 받지 않아요.");

  const name = jobNameSchema.safeParse(getRouterParam(event, "name"));
  if (!name.success) return sendJsonError(event, 404, "작업을 찾지 못했어요.");
  const body = bodySchema.safeParse(await readJson(event));
  if (!body.success) return sendJsonError(event, 400, firstError(body.error));

  const { enabled, intervalSeconds } = body.data;
  let job = null;
  // 켜기는 "지금 바로 실행"으로 일정을 당기므로, 주기 변경보다 나중에 처리한다
  if (intervalSeconds !== undefined) job = await setJobInterval(name.data, intervalSeconds);
  if (enabled !== undefined) job = await setJobEnabled(name.data, enabled);
  return job ?? sendJsonError(event, 404, "작업을 찾지 못했어요.");
});
