import { cardStatuses, type CardJson, type CardStatus } from "#shared/cards/types";

export type { CardStatus };

/** 화면에서 쓰는 카드. API가 준 모양을 그대로 쓴다. */
export type StudyCard = CardJson;

export const statusMeta: Record<CardStatus, { label: string; dotClass: string; textClass: string }> = {
  todo: { label: "할 일", dotClass: "bg-status-todo", textClass: "text-status-todo" },
  doing: { label: "진행 중", dotClass: "bg-status-doing", textClass: "text-status-doing" },
  done: { label: "완료", dotClass: "bg-status-done", textClass: "text-status-done" },
};

export const statusOrder = cardStatuses;
