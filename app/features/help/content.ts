/** 도움말 페이지(/help)의 글. `백틱`으로 감싼 부분은 코드 모양으로 보인다(RichText). 기능이 바뀌면 여기도 함께 고친다. */

/** 화면별 안내. 이름과 아이콘은 nav.ts의 mainNav에서 가져오므로 주소만 맞춘다. */
export const screenGuides: Record<string, { summary: string; tips: string[] }> = {
  "/": {
    summary: "공부 카드의 개수, 주간 추이, 마감이 가까운 카드를 한 화면에서 봅니다.",
    tips: [
      "‘주간 학습 추이’의 버튼으로 완료 카드와 학습 시간을 바꿔 볼 수 있습니다.",
      "‘마감 예정 카드’는 완료하지 않은 카드만 마감일 순서로 보여 줍니다.",
    ],
  },
  "/components": {
    summary: "버튼, 입력창, 대화상자 같은 화면 부품을 직접 눌러 보며 고릅니다.",
    tips: [
      "제목 옆의 작은 글자가 `app/components/ui/` 아래 폴더 이름입니다.",
      "화면이 넓으면 오른쪽 목차로, 좁으면 위쪽 분류 버튼으로 이동합니다.",
    ],
  },
  "/learn": {
    summary: "Vue와 Nuxt를 주제별로 배웁니다. 번호 순서대로 보면 됩니다.",
    tips: [
      "레슨은 ‘배울 것 → 예제 → 코드 보기 → 직접 해 볼 것’ 순서로 되어 있습니다.",
      "‘코드 보기’의 파일을 누르면 VS Code에서 바로 열립니다.",
    ],
  },
};

export const firstSteps = [
  "대시보드를 둘러보며 카드, 상태, 마감일이 어떻게 보이는지 익힙니다.",
  "학습 목차에서 첫 레슨 ‘상태와 이벤트’를 열고 예제를 직접 눌러 봅니다.",
  "레슨 아래쪽 ‘코드 보기’로 파일을 열고, ‘직접 해 볼 것’을 하나 골라 고쳐 봅니다. 저장하면 화면에 바로 반영됩니다.",
  "필요한 화면 부품이 있으면 컨트롤 예제에서 찾아 씁니다.",
];

export const faqs = [
  {
    id: "card-not-saved",
    question: "카드를 추가했는데 목록에 보이지 않아요.",
    answer:
      "아직 저장 기능이 없습니다. ‘카드 추가’는 입력과 검사를 연습하는 화면이라, 알림만 뜨고 카드는 저장되지 않습니다.",
  },
  {
    id: "fixed-date",
    question: "대시보드 날짜가 오늘이 아니에요.",
    answer:
      "대시보드는 샘플 데이터를 씁니다. 남은 기간이 늘 같게 계산되도록 `app/features/cards/sample-data.ts`에서 ‘오늘’을 고정해 두었습니다.",
  },
  {
    id: "search",
    question: "위쪽 카드 검색이 동작하지 않아요.",
    answer: "지금은 자리만 잡아 둔 입력창입니다. 동작하는 검색은 ‘검색 UX’ 레슨에서 볼 수 있습니다.",
  },
  {
    id: "db-error",
    question: "‘DB에서 메모를 읽지 못했어요’가 나와요.",
    answer:
      "PostgreSQL이 켜져 있는지, `.env`의 `DATABASE_URL`이 맞는지 확인하고 서버를 다시 켜세요. 테이블이 없다면 `test-react` 폴더에서 `npm run db:migrate`를 실행하세요. ‘데이터 다루기’와 ‘백그라운드 작업’을 뺀 레슨은 DB 없이도 볼 수 있습니다.",
  },
  {
    id: "shared-memo",
    question: "제가 쓰지 않은 메모가 보여요.",
    answer: "`test-react`와 같은 DB를 함께 쓰기 때문입니다. 한쪽에서 추가하거나 지운 메모는 다른 쪽에도 반영됩니다.",
  },
  {
    id: "job-stopped",
    question: "주기 작업이 실행되지 않아요.",
    answer:
      "주기 작업은 서버가 켜져 있는 동안만 돕니다. ‘작업 관리 화면’ 레슨에서 작업이 켜져 있는지 보고, `.env`에 `DATABASE_URL`이 있는지, `JOB_SCHEDULER`가 `off`로 되어 있지 않은지 확인하세요.",
  },
  {
    id: "reset",
    question: "예제에 입력한 내용이 새로고침하면 사라져요.",
    answer:
      "예제 대부분은 값을 화면의 메모리에만 둡니다. 새로고침해도 남기는 방법은 ‘컴포저블’(브라우저 저장소), ‘URL 상태’(주소), ‘DB CRUD’(DB) 레슨에서 배웁니다.",
  },
  {
    id: "view",
    question: "메뉴를 접거나 어두운 화면으로 바꾸고 싶어요.",
    answer:
      "메뉴는 제목 왼쪽 버튼이나 `Ctrl + B`(Mac은 `⌘ + B`)로 접고 펼칩니다. 어두운 화면은 오른쪽 위 해·달 버튼에서 고릅니다.",
  },
];

export const codeMap = [
  { path: "app/pages/", role: "주소마다 하나씩 있는 화면. 파일 이름이 곧 주소입니다." },
  { path: "app/features/", role: "기능별 화면 조각과 로직. 직접 작성한 코드가 가장 많은 곳입니다." },
  { path: "app/components/layout/", role: "사이드바, 헤더, 메뉴 목록" },
  { path: "app/composables/", role: "여러 화면이 함께 쓰는 로직" },
  { path: "app/components/ui/", role: "shadcn-vue가 복사해 준 화면 부품. 일부만 직접 고쳤습니다." },
  { path: "server/", role: "API, DB 접근, 주기 작업. 서버에서만 실행됩니다." },
  { path: "shared/", role: "화면과 서버가 함께 쓰는 타입과 입력 검사 규칙" },
];
