import { z } from "zod";

import { cardStatuses } from "./types";

/**
 * 카드 입력 검증 규칙 (Zod). 화면(CardForm)과 서버(server/api/cards)가 함께 쓴다.
 * 규칙과 문구는 test-spring의 카드 API와 같다. 앞뒤 공백 제거처럼 값을 정리한 뒤에 검사한다.
 */

export const MAX_TAGS = 5;

const NOT_OBJECT = "카드 내용을 JSON으로 보내 주세요.";

const content = {
  title: z
    .string("제목을 입력해 주세요.")
    .trim()
    .min(1, "제목을 입력해 주세요.")
    .max(100, "제목은 100자까지 쓸 수 있어요."),
  /** 공백뿐이면 null로 저장한다 */
  description: z
    .string("설명은 글자로 보내 주세요.")
    .trim()
    .max(1000, "설명은 1000자까지 쓸 수 있어요.")
    .nullish()
    .transform((v) => v || null),
  /** 공백 제거 → 빈 값 제거 → 중복 제거를 마친 목록을 검사한다 */
  tags: z
    .array(z.string("태그는 글자로 보내 주세요."), "태그는 목록으로 보내 주세요.")
    .nullish()
    .transform((list) => [...new Set((list ?? []).map((t) => t.trim()).filter(Boolean))])
    .pipe(
      z
        .array(z.string().max(20, "태그는 20자까지 쓸 수 있어요."))
        .max(MAX_TAGS, `태그는 ${MAX_TAGS}개까지 넣을 수 있어요.`),
    ),
  dueDate: z.iso
    .date("마감일은 2026-12-07처럼 써 주세요.")
    .nullish()
    .transform((v) => v ?? null),
};

const status = z.enum(cardStatuses, "상태는 todo, doing, done 중 하나여야 해요.");

/** 새 카드 (POST) */
export const createCardSchema = z.object({ ...content, status: status.default("todo") }, NOT_OBJECT);

/** 내용 전체 바꾸기 (PUT). 빠진 선택 필드는 비운다. 상태는 PATCH .../status로만 바꾼다. */
export const updateCardSchema = z.object(content, NOT_OBJECT);

/** 칸 이동 (PATCH .../status) */
export const changeStatusSchema = z.object({ status }, NOT_OBJECT);

// 값이 빈 조건(?q=)은 없는 것으로 본다
const keyword = z
  .string()
  .trim()
  .optional()
  .transform((v) => v || undefined);

/** 목록 검색 조건 (모두 선택) */
export const cardFilterSchema = z.object({ status: status.optional(), tag: keyword, q: keyword });

/** 주소의 id. DB의 integer 범위를 넘으면 조회하기 전에 거른다. */
export const cardIdSchema = z.coerce.number().int().positive().max(2_147_483_647);

export type CreateCard = z.output<typeof createCardSchema>;
export type UpdateCard = z.output<typeof updateCardSchema>;
export type CardFilter = z.output<typeof cardFilterSchema>;
