export type CardStatus = "todo" | "doing" | "done";

export const STATUS_LABEL: Record<CardStatus, string> = {
  todo: "할 일",
  doing: "진행 중",
  done: "완료",
};

export const STATUSES = Object.keys(STATUS_LABEL) as CardStatus[];

export function isStatus(value: unknown): value is CardStatus {
  return typeof value === "string" && value in STATUS_LABEL;
}

/** 저장 같은 비동기 작업을 흉내 낸다. */
export function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export function failAfter(ms: number) {
  return new Promise<never>((_, reject) => setTimeout(() => reject(new Error("network")), ms));
}
