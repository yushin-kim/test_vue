/** 학습 계획표의 상태와 규칙. Vue를 전혀 쓰지 않는 순수 함수라서 따로 테스트하기 쉽다. */

export type PlanItem = { id: number; title: string; minutes: number };
export type PlanState = { items: PlanItem[]; nextId: number };

/** 일어날 수 있는 일의 목록. type 글자를 잘못 쓰면 TypeScript가 바로 알려 준다. */
export type PlanAction =
  | { type: "added"; title: string }
  | { type: "minutesChanged"; id: number; by: number }
  | { type: "removed"; id: number }
  | { type: "reset" };

export const initialPlan: PlanState = {
  items: [
    { id: 1, title: "리듀서 패턴 읽기", minutes: 30 },
    { id: 2, title: "예제 따라 하기", minutes: 50 },
  ],
  nextId: 3,
};

export const MIN_MINUTES = 10;
export const MAX_MINUTES = 120;

/** (지금 상태, 일어난 일) → 다음 상태. 받은 상태를 고치지 않고 새 객체를 돌려준다. */
export function planReducer(state: PlanState, action: PlanAction): PlanState {
  switch (action.type) {
    case "added":
      return {
        items: [...state.items, { id: state.nextId, title: action.title, minutes: 30 }],
        nextId: state.nextId + 1,
      };
    case "minutesChanged":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, minutes: Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, item.minutes + action.by)) }
            : item,
        ),
      };
    case "removed":
      return { ...state, items: state.items.filter((item) => item.id !== action.id) };
    case "reset":
      return initialPlan;
  }
}
