export type CardStatus = "todo" | "doing" | "done";

/** PLAN.md의 데이터 모델. DB의 cards 테이블(server/db/schema.ts)과 같은 모양이다. */
export type StudyCard = {
  id: string;
  title: string;
  description?: string;
  tags: string[];
  status: CardStatus;
  /** YYYY-MM-DD */
  dueDate?: string;
  /** YYYY-MM-DD */
  createdAt: string;
  /** 완료한 날 (status가 done일 때만). YYYY-MM-DD */
  completedAt?: string;
};

export const statusMeta: Record<CardStatus, { label: string; dotClass: string; textClass: string }> = {
  todo: { label: "할 일", dotClass: "bg-status-todo", textClass: "text-status-todo" },
  doing: { label: "진행 중", dotClass: "bg-status-doing", textClass: "text-status-doing" },
  done: { label: "완료", dotClass: "bg-status-done", textClass: "text-status-done" },
};

export const statusOrder: CardStatus[] = ["todo", "doing", "done"];
