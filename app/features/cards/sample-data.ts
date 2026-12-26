import type { StudyCard } from "./types";

/**
 * 프론트엔드 학습용 샘플 데이터. 로드맵 4단계(F6)에서 PostgreSQL 조회로 바꾼다.
 * 날짜 계산이 항상 같은 결과를 내도록 "오늘"을 고정한다.
 */
export const SAMPLE_TODAY = "2026-12-05";

export const sampleCards: StudyCard[] = [
  // 할 일
  {
    id: "c01",
    title: "useEffect 정리 함수 이해하기",
    description: "구독 해제와 타이머 정리 예제를 직접 만들어 본다.",
    tags: ["React", "훅"],
    status: "todo",
    dueDate: "2026-12-07",
    createdAt: "2026-11-28",
  },
  {
    id: "c02",
    title: "App Router 동적 경로와 generateStaticParams",
    tags: ["Next.js", "라우팅"],
    status: "todo",
    dueDate: "2026-12-12",
    createdAt: "2026-11-30",
  },
  {
    id: "c03",
    title: "Zod 스키마로 폼 검증하기",
    description: "카드 추가 폼에 제목 필수, 태그 최대 5개 규칙을 넣는다.",
    tags: ["폼", "Zod", "TypeScript"],
    status: "todo",
    dueDate: "2026-12-06",
    createdAt: "2026-12-01",
  },
  {
    id: "c04",
    title: "Drizzle 스키마 작성과 마이그레이션",
    tags: ["DB", "Drizzle", "PostgreSQL", "백엔드"],
    status: "todo",
    dueDate: "2026-12-19",
    createdAt: "2026-12-02",
  },
  {
    id: "c05",
    title: "Tailwind v4 테마 변수 정리",
    tags: ["CSS", "Tailwind"],
    status: "todo",
    createdAt: "2026-12-03",
  },
  {
    id: "c06",
    title: "TypeScript 제네릭 연습 문제 10개",
    tags: ["TypeScript"],
    status: "todo",
    dueDate: "2026-12-03",
    createdAt: "2026-11-25",
  },
  // 진행 중
  {
    id: "c07",
    title: "shadcn/ui 컴포넌트 전체 훑어보기",
    description: "컨트롤 예제 페이지를 보며 각 컴포넌트의 변형을 정리한다.",
    tags: ["UI", "shadcn/ui"],
    status: "doing",
    dueDate: "2026-12-08",
    createdAt: "2026-12-01",
  },
  {
    id: "c08",
    title: "useState와 useReducer 비교 정리",
    tags: ["React", "상태"],
    status: "doing",
    dueDate: "2026-12-05",
    createdAt: "2026-11-29",
  },
  {
    id: "c09",
    title: "대시보드 레이아웃 만들기",
    description: "사이드바, 헤더, 통계 카드, 차트를 배치한다.",
    tags: ["Next.js", "UI"],
    status: "doing",
    dueDate: "2026-12-10",
    createdAt: "2026-12-04",
  },
  {
    id: "c10",
    title: "서버 컴포넌트와 클라이언트 컴포넌트 경계",
    tags: ["React", "Next.js", "RSC"],
    status: "doing",
    dueDate: "2026-12-04",
    createdAt: "2026-11-27",
  },
  { id: "c11", title: "recharts로 주간 통계 차트 그리기", tags: ["차트"], status: "doing", createdAt: "2026-12-04" },
  // 완료
  {
    id: "c12",
    title: "JSX와 컴포넌트 분리",
    tags: ["React"],
    status: "done",
    dueDate: "2026-11-24",
    createdAt: "2026-11-18",
    completedAt: "2026-11-23",
  },
  {
    id: "c13",
    title: "props와 children 이해하기",
    tags: ["React"],
    status: "done",
    dueDate: "2026-11-26",
    createdAt: "2026-11-20",
    completedAt: "2026-11-26",
  },
  {
    id: "c14",
    title: "리스트 렌더링과 key",
    tags: ["React"],
    status: "done",
    createdAt: "2026-11-22",
    completedAt: "2026-11-28",
  },
  {
    id: "c15",
    title: "Node.js와 npm 설치",
    tags: ["환경"],
    status: "done",
    createdAt: "2026-12-05",
    completedAt: "2026-12-05",
  },
  {
    id: "c16",
    title: "Git SSH 키 등록과 첫 push",
    tags: ["Git", "환경"],
    status: "done",
    createdAt: "2026-12-05",
    completedAt: "2026-12-05",
  },
  {
    id: "c17",
    title: "PostgreSQL 18 로컬 설치",
    tags: ["DB", "환경"],
    status: "done",
    createdAt: "2026-12-05",
    completedAt: "2026-12-05",
  },
  {
    id: "c18",
    title: "create-next-app으로 프로젝트 생성",
    tags: ["Next.js", "환경"],
    status: "done",
    createdAt: "2026-12-05",
    completedAt: "2026-12-05",
  },
];

/** 주간 학습 기록 (최근 8주). 월요일 시작 주의 첫날 기준. */
export const weeklyStats = [
  { week: "10월 13일", completed: 2, hours: 5 },
  { week: "10월 20일", completed: 3, hours: 6 },
  { week: "10월 27일", completed: 1, hours: 3 },
  { week: "11월 3일", completed: 4, hours: 8 },
  { week: "11월 10일", completed: 3, hours: 7 },
  { week: "11월 17일", completed: 5, hours: 9 },
  { week: "11월 24일", completed: 3, hours: 7 },
  { week: "12월 1일", completed: 5, hours: 8 },
];

export const recentActivity = [
  { id: "a1", text: "‘create-next-app으로 프로젝트 생성’을 완료했어요.", time: "오늘 14:20" },
  { id: "a2", text: "‘대시보드 레이아웃 만들기’를 진행 중으로 옮겼어요.", time: "오늘 13:05" },
  { id: "a3", text: "‘PostgreSQL 18 로컬 설치’를 완료했어요.", time: "오늘 11:40" },
  { id: "a4", text: "‘Drizzle 스키마 작성과 마이그레이션’ 카드를 추가했어요.", time: "어제 21:10" },
  { id: "a5", text: "‘서버 컴포넌트와 클라이언트 컴포넌트 경계’의 마감이 지났어요.", time: "어제 00:00" },
];
