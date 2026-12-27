export const cardStatuses = ["todo", "doing", "done"] as const;
export type CardStatus = (typeof cardStatuses)[number];

/** API가 JSON으로 돌려주는 카드. 비어 있는 값은 null이고, 시각은 JSON에서 문자열이 된다. */
export type CardJson = {
  id: number;
  title: string;
  description: string | null;
  tags: string[];
  status: CardStatus;
  /** YYYY-MM-DD */
  dueDate: string | null;
  /** 완료한 시각 (status가 done일 때만) */
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
};
