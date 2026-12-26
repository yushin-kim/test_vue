import { z } from "zod";

/**
 * 입력 검증 규칙 (Zod). shared/ 폴더라서 화면(app/)과 서버(server/)가 같은 규칙을 쓸 수 있다.
 * 서버로 들어오는 값은 항상 믿지 말고 여기서 한 번 검사한다.
 */

const title = z.string().trim().min(1, "제목을 입력해 주세요.").max(100, "제목은 100자까지 쓸 수 있어요.");

/** 새 메모 (POST) */
export const createMemoSchema = z.object({ title });

/** 메모 일부 수정 (PATCH): 보낸 필드만 바꾼다 */
export const updateMemoSchema = z
  .object({ title: title.optional(), done: z.boolean().optional() })
  .refine((v) => v.title !== undefined || v.done !== undefined, "바꿀 값(title 또는 done)을 하나 이상 보내 주세요.");

/** URL이나 폼에서 받은 id ("3" 같은 문자열도 숫자로 바꿔 검사) */
export const memoIdSchema = z.coerce.number().int().positive();

/** Zod 오류에서 첫 번째 메시지만 꺼낸다 */
export function firstError(error: z.ZodError) {
  return error.issues[0]?.message ?? "입력값을 확인해 주세요.";
}
