import { and, desc, eq, ilike, ne, or, sql } from "drizzle-orm";

import { addDays, DAY_MS, seoulDay } from "#shared/cards/day";
import type { CardFilter, CreateCard, UpdateCard } from "#shared/cards/schema";
import type { CardStatus } from "#shared/cards/types";
import { db } from "~~/server/db";
import { cards } from "~~/server/db/schema";

/** 카드 DB 접근 함수 모음. server/api/cards 아래의 핸들러가 부른다. */

/** 사용자가 입력한 %와 _를 와일드카드가 아닌 글자 그대로 찾게 한다 */
const escapeLike = (text: string) => text.replace(/[\\%_]/g, "\\$&");

/** 값이 있는 조건만 AND로 묶는다. and()는 undefined를 건너뛴다. */
export async function listCards({ status, tag, q }: CardFilter) {
  const pattern = q && `%${escapeLike(q)}%`;
  return db
    .select()
    .from(cards)
    .where(
      and(
        status && eq(cards.status, status),
        tag ? sql`${tag} = any(${cards.tags})` : undefined,
        pattern ? or(ilike(cards.title, pattern), ilike(cards.description, pattern)) : undefined,
      ),
    )
    .orderBy(desc(cards.id));
}

export async function getCard(id: number) {
  const [card] = await db.select().from(cards).where(eq(cards.id, id));
  return card ?? null;
}

const completedAtFor = (status: CardStatus) => (status === "done" ? new Date() : null);

export async function createCard(input: CreateCard) {
  const [card] = await db
    .insert(cards)
    .values({ ...input, completedAt: completedAtFor(input.status) })
    .returning();
  return card!;
}

export async function updateCard(id: number, input: UpdateCard) {
  const [card] = await db.update(cards).set(input).where(eq(cards.id, id)).returning();
  return card ?? null;
}

/** 상태가 실제로 달라질 때만 바꾼다. 이미 완료한 카드에 다시 done을 보내도 처음 완료한 시각이 남는다. */
export async function changeCardStatus(id: number, status: CardStatus) {
  const [card] = await db
    .update(cards)
    .set({ status, completedAt: completedAtFor(status) })
    .where(and(eq(cards.id, id), ne(cards.status, status)))
    .returning();
  return card ?? getCard(id); // 바뀐 줄이 없으면 같은 상태이거나 없는 id다
}

export async function deleteCard(id: number) {
  const deleted = await db.delete(cards).where(eq(cards.id, id)).returning({ id: cards.id });
  return deleted.length > 0;
}

/** 예시 카드. 오늘을 기준으로 날짜를 만들어 언제 넣어도 마감 표시와 통계가 자연스럽게 보인다. */
export async function insertSampleCards() {
  const now = Date.now();
  const today = seoulDay(new Date(now));
  const ago = (days: number) => new Date(now - days * DAY_MS);
  const due = (days: number) => addDays(today, days);

  await db.insert(cards).values([
    { title: "JSX와 템플릿 문법 비교하기", tags: ["Vue"], status: "done", createdAt: ago(52), completedAt: ago(48) },
    { title: "PostgreSQL 로컬 설치", tags: ["DB", "환경"], status: "done", createdAt: ago(45), completedAt: ago(41) },
    {
      title: "props와 emit 이해하기",
      tags: ["Vue"],
      status: "done",
      dueDate: due(-33),
      createdAt: ago(40),
      completedAt: ago(34),
    },
    { title: "v-for와 key", tags: ["Vue"], status: "done", createdAt: ago(35), completedAt: ago(33) },
    {
      title: "Tailwind v4 테마 변수 정리",
      tags: ["CSS", "Tailwind"],
      status: "done",
      dueDate: due(-22),
      createdAt: ago(30),
      completedAt: ago(20),
    },
    {
      title: "computed와 watch 구분하기",
      tags: ["Vue", "반응성"],
      status: "done",
      dueDate: due(-12),
      createdAt: ago(18),
      completedAt: ago(13),
    },
    { title: "shadcn-vue 컴포넌트 훑어보기", tags: ["UI"], status: "done", createdAt: ago(12), completedAt: ago(7) },
    {
      title: "useFetch로 목록 읽기",
      tags: ["Nuxt"],
      status: "done",
      dueDate: due(1),
      createdAt: ago(6),
      completedAt: ago(0),
    },
    {
      title: "Zod 규칙을 화면과 서버에서 함께 쓰기",
      description: "제목 필수, 태그 최대 5개 규칙이 어디에서 검사되는지 따라가 본다.",
      tags: ["폼", "Zod", "TypeScript"],
      status: "doing",
      dueDate: due(0),
      createdAt: ago(5),
    },
    {
      title: "Drizzle 쿼리를 SQL로 읽어 보기",
      tags: ["DB", "Drizzle", "PostgreSQL", "백엔드"],
      status: "doing",
      dueDate: due(5),
      createdAt: ago(4),
    },
    { title: "TypeScript 제네릭 연습 문제 10개", tags: ["TypeScript"], dueDate: due(-2), createdAt: ago(9) },
    {
      title: "watch 정리 함수 이해하기",
      description: "타이머와 구독을 정리하지 않으면 무슨 일이 생기는지 예제로 확인한다.",
      tags: ["Vue", "반응성"],
      dueDate: due(2),
      createdAt: ago(3),
    },
    { title: "Vitest로 첫 테스트 쓰기", tags: ["테스트"], dueDate: due(12), createdAt: ago(1) },
    { title: "Nuxt 렌더링 방식 정리", tags: ["Nuxt"], createdAt: ago(1) },
  ]);
}
