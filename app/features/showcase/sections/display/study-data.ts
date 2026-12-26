export type StudyStatus = "todo" | "doing" | "done";

export const STATUSES: StudyStatus[] = ["todo", "doing", "done"];

export const STATUS_LABEL: Record<StudyStatus, string> = {
  todo: "할 일",
  doing: "진행 중",
  done: "완료",
};

export type StudyCard = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  due: string;
  status: StudyStatus;
  dueState?: "soon" | "overdue";
  dueNote?: string;
};

export const STUDY_CARDS: StudyCard[] = [
  {
    id: "SB-101",
    title: "선형대수 3장 복습",
    description: "고유값과 고유벡터 예제 10문제를 다시 풀어 보세요.",
    tags: ["수학", "복습"],
    due: "12월 7일 (월)",
    status: "todo",
    dueState: "soon",
    dueNote: "D-2",
  },
  {
    id: "SB-102",
    title: "React 19 공식 문서 읽기",
    description: "Actions와 useOptimistic 부분을 정리합니다.",
    tags: ["프론트엔드", "문서", "정리"],
    due: "12월 9일 (수)",
    status: "doing",
  },
  {
    id: "SB-103",
    title: "토익 LC Part 3 모의고사",
    description: "실전처럼 시간을 재고 풀어 봅니다.",
    tags: ["영어"],
    due: "12월 2일 (수)",
    status: "doing",
    dueState: "overdue",
    dueNote: "3일 지남",
  },
  {
    id: "SB-104",
    title: "운영체제 스케줄링 정리",
    description: "FCFS, SJF, RR 비교표를 만듭니다.",
    tags: ["CS", "정리"],
    due: "12월 1일 (화)",
    status: "done",
  },
  {
    id: "SB-105",
    title: "알고리즘 그래프 탐색 5문제",
    description: "BFS와 DFS를 각각 구현해 보세요.",
    tags: ["알고리즘", "코딩테스트"],
    due: "12월 12일 (토)",
    status: "todo",
  },
];

/** 한 상태에 속한 카드만 고른다. */
export function cardsByStatus(status: StudyStatus) {
  return STUDY_CARDS.filter((card) => card.status === status);
}
