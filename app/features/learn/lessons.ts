import {
  Activity,
  AlarmClock,
  Box,
  CalendarClock,
  ClipboardPen,
  Columns3,
  Crosshair,
  Database,
  DatabaseZap,
  Hourglass,
  Keyboard,
  LayoutGrid,
  Link2,
  ListChecks,
  LoaderCircle,
  MessageSquareWarning,
  MousePointerClick,
  Puzzle,
  Search,
  Share2,
  TextCursorInput,
  Timer,
  Undo2,
  Webhook,
  Workflow,
  Wrench,
} from "@lucide/vue";
import type { LucideIcon } from "@lucide/vue";

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  part: "ui" | "vue" | "ux" | "data" | "jobs";
};

/** 학습 페이지 목록. 주소(slug)는 test-react와 같게 두어 나란히 비교할 수 있다. 순서대로 공부하면 된다. 새 레슨을 만들면 여기에 한 줄 추가한다. */
export const lessons: Lesson[] = [
  {
    slug: "state",
    title: "상태와 이벤트",
    summary: "ref로 값을 기억하고 버튼 클릭으로 바꿉니다.",
    icon: MousePointerClick,
    part: "ui",
  },
  {
    slug: "form",
    title: "입력 폼",
    summary: "v-model로 입력값을 상태와 잇고, 제출할 때 검사합니다.",
    icon: TextCursorInput,
    part: "ui",
  },
  {
    slug: "list",
    title: "목록 렌더링",
    summary: "배열을 v-for로 그리고, 추가·삭제·검색을 해 봅니다.",
    icon: ListChecks,
    part: "ui",
  },
  {
    slug: "flex",
    title: "Flex 레이아웃",
    summary: "가로 정렬과 간격을 직접 바꿔 보며 익힙니다.",
    icon: Columns3,
    part: "ui",
  },
  {
    slug: "grid",
    title: "Grid 레이아웃",
    summary: "화면 폭에 따라 열 수가 바뀌는 격자를 만듭니다.",
    icon: LayoutGrid,
    part: "ui",
  },
  {
    slug: "dialog",
    title: "대화상자와 알림",
    summary: "대화상자를 열고 닫고, 결과를 토스트로 알립니다.",
    icon: MessageSquareWarning,
    part: "ui",
  },
  {
    slug: "css-3d",
    title: "3D 화면",
    summary: "CSS만으로 돌려 보는 그래프와 뒤집는 카드를 만듭니다.",
    icon: Box,
    part: "ui",
  },
  {
    slug: "props",
    title: "컴포넌트와 props",
    summary: "화면을 조각으로 나누고 props와 emit으로 주고받습니다.",
    icon: Puzzle,
    part: "vue",
  },
  {
    slug: "effect",
    title: "watch와 정리",
    summary: "타이머와 연결을 켜고, 끝나면 정리합니다.",
    icon: Timer,
    part: "vue",
  },
  {
    slug: "ref",
    title: "템플릿 ref",
    summary: "입력칸에 포커스를 주고, 보이지 않는 값을 기억합니다.",
    icon: Crosshair,
    part: "vue",
  },
  {
    slug: "reducer",
    title: "리듀서 패턴",
    summary: "상태를 바꾸는 규칙을 한 곳에 모읍니다.",
    icon: Workflow,
    part: "vue",
  },
  {
    slug: "context",
    title: "provide / inject",
    summary: "멀리 떨어진 컴포넌트에 값을 바로 전달합니다.",
    icon: Share2,
    part: "vue",
  },
  {
    slug: "custom-hook",
    title: "컴포저블",
    summary: "반복되는 상태 코드를 나만의 컴포저블로 만듭니다.",
    icon: Wrench,
    part: "vue",
  },
  {
    slug: "suspense",
    title: "Suspense와 오류 경계",
    summary: "준비된 부분부터 보여 주고, 실패한 부분만 바꿉니다.",
    icon: Hourglass,
    part: "vue",
  },
  {
    slug: "url-state",
    title: "URL 상태",
    summary: "필터와 정렬을 주소에 담아 공유할 수 있게 합니다.",
    icon: Link2,
    part: "vue",
  },
  {
    slug: "ux-states",
    title: "로딩·빈 화면·오류",
    summary: "성공 말고도 필요한 세 가지 화면을 만듭니다.",
    icon: LoaderCircle,
    part: "ux",
  },
  {
    slug: "ux-optimistic",
    title: "즉시 반응과 되돌리기",
    summary: "먼저 바꿔 보여 주고, 실패하거나 실수하면 되돌립니다.",
    icon: Undo2,
    part: "ux",
  },
  {
    slug: "ux-search",
    title: "검색 UX",
    summary: "요청은 줄이고, 키보드로 빠르게 찾게 합니다.",
    icon: Search,
    part: "ux",
  },
  {
    slug: "ux-form",
    title: "친절한 폼",
    summary: "오류를 알맞은 때 알려 주고 쓰던 글을 지킵니다.",
    icon: ClipboardPen,
    part: "ux",
  },
  {
    slug: "ux-a11y",
    title: "키보드와 접근성",
    summary: "마우스 없이도, 화면을 보지 않아도 쓸 수 있게 합니다.",
    icon: Keyboard,
    part: "ux",
  },
  {
    slug: "db-read",
    title: "DB 조회",
    summary: "useFetch로 PostgreSQL 데이터를 읽어 표로 보여 줍니다.",
    icon: Database,
    part: "data",
  },
  {
    slug: "db-crud",
    title: "DB CRUD",
    summary: "API와 refresh로 메모를 추가·수정·삭제합니다.",
    icon: DatabaseZap,
    part: "data",
  },
  {
    slug: "rest-api",
    title: "REST API",
    summary: "server/api로 만든 API를 fetch로 호출합니다.",
    icon: Webhook,
    part: "data",
  },
  {
    slug: "scheduler",
    title: "주기 작업 스케줄러",
    summary: "서버가 켜져 있는 동안 정해진 간격으로 일하게 합니다.",
    icon: CalendarClock,
    part: "jobs",
  },
  {
    slug: "job-monitor",
    title: "작업 관리 화면",
    summary: "실행 기록을 보고, 주기를 바꾸고, 직접 실행합니다.",
    icon: Activity,
    part: "jobs",
  },
  {
    slug: "cron-api",
    title: "외부 cron과 API",
    summary: "바깥의 스케줄러가 비밀 값으로 작업을 부르게 합니다.",
    icon: AlarmClock,
    part: "jobs",
  },
];

export const lessonParts = [
  { id: "ui", title: "화면 만들기", description: "Vue 상태, 폼, 목록과 Tailwind 레이아웃" },
  { id: "vue", title: "Vue 더 배우기", description: "컴포넌트를 나누는 법, 컴포저블, Suspense, URL 상태" },
  { id: "ux", title: "UX 다듬기", description: "기다림, 실수, 오류를 편하게 만드는 화면과 접근성" },
  { id: "data", title: "데이터 다루기", description: "PostgreSQL, Drizzle ORM, useFetch, REST API" },
  { id: "jobs", title: "백그라운드 작업", description: "주기적으로 도는 서버 작업, 실행 기록, 외부 cron" },
] as const;

export const lessonHref = (slug: string) => `/learn/${slug}`;
