# 개발 환경

`test-vue`의 구성과 로컬 실행 방법입니다. 주소별 흐름은 [PAGE_FLOW.md](PAGE_FLOW.md), 화면 디자인 기준은 [DESIGN.md](../DESIGN.md)를 보세요.

## 기술 스택

| 영역       | 기술                                                         |
| ---------- | ------------------------------------------------------------ |
| 프레임워크 | Nuxt 4 (Vue 3.5, Vite, Nitro 서버)                           |
| 언어       | TypeScript (strict)                                          |
| UI         | shadcn-vue (Reka UI, Nova 프리셋) + Tailwind CSS v4          |
| 차트       | Unovis                                                       |
| DB / ORM   | PostgreSQL 18 + Drizzle ORM                                  |
| 입력 검사  | Zod                                                          |
| 품질 도구  | ESLint (`@nuxt/eslint`), Prettier, `vue-tsc`                 |
| 형상 관리  | Git + GitHub (`git@github.com:yushin-kim/test_vue.git`, SSH) |

## 처음 실행하기

Node.js와 PostgreSQL이 필요합니다. 이 PC에는 `test-react`를 만들 때 이미 설치했습니다.

1. 의존성을 설치합니다.
   ```powershell
   npm install
   ```
2. `.env.example`을 `.env`로 복사하고 `DATABASE_URL`을 채웁니다. `.env`는 커밋하지 않습니다.
3. 테이블이 없다면 **`test-react` 폴더에서** `npm run db:migrate`를 한 번 실행합니다. ([DB](#db) 참고)
4. 개발 서버를 켭니다. 주소는 http://localhost:3001 입니다.
   ```powershell
   npm run dev
   ```

`test-react`는 3000번 포트를 쓰므로 둘을 동시에 켤 수 있습니다. DB가 없어도 화면 레슨은 볼 수 있고, DB를 쓰는 레슨에는 오류 안내가 나옵니다.

## 명령

| 명령                                      | 설명                                            |
| ----------------------------------------- | ----------------------------------------------- |
| `npm run dev`                             | 개발 서버 (핫 리로드)                           |
| `npm run build`                           | 프로덕션 빌드 (`.output/`)                      |
| `npm run start`                           | 빌드 결과 실행 (3001번 포트)                    |
| `npm run typecheck`                       | 타입 검사 (`.vue` 파일 포함)                    |
| `npm run lint`                            | ESLint 검사                                     |
| `npm run format` / `npm run format:check` | Prettier로 정리 / 검사                          |
| `npm run db:studio`                       | 브라우저에서 DB 표를 보고 고치는 Drizzle Studio |

> 개발 서버와 빌드는 둘 다 `.nuxt/` 폴더를 씁니다. 빌드하기 전에 개발 서버를 꺼 주세요.

## 환경 변수

| 이름            | 필요                  | 설명                                                                                  |
| --------------- | --------------------- | ------------------------------------------------------------------------------------- |
| `DATABASE_URL`  | DB를 쓰는 화면에 필요 | PostgreSQL 접속 주소                                                                  |
| `CRON_SECRET`   | 선택                  | `/api/cron/{name}`을 부를 때 확인하는 비밀 값. 없으면 이 API는 항상 503을 돌려줍니다. |
| `JOB_SCHEDULER` | 선택                  | `off`로 두면 서버 안의 스케줄러를 켜지 않습니다.                                      |

바꾼 뒤에는 서버를 다시 켜야 합니다.

## DB

`test-react`와 **같은 DB(`test_web`)를 함께 씁니다.** 한쪽에서 추가한 메모가 다른 쪽에도 보입니다.

- **마이그레이션은 `test-react`가 관리합니다.** 여기에는 `db:generate`와 `db:migrate` 명령이 없습니다. 두 프로젝트가 각자 테이블을 바꾸면 기록이 어긋나기 때문입니다.
- `test-react`의 `src/db/schema.ts`가 바뀌면 `server/db/schema.ts`에도 똑같이 옮깁니다.
- 두 서버를 함께 켜도 주기 작업이 두 번 돌지 않습니다. 각 서버가 DB에서 작업을 먼저 맡은 뒤 실행하기 때문입니다. 대신 어느 서버가 실행할지는 그때그때 다릅니다.

## 폴더 구조

```
app/                         브라우저와 화면
├─ app.vue                   테마·툴팁·토스트, 페이지 제목 규칙
├─ assets/css/main.css       DESIGN.md 토큰, 호버 유틸리티
├─ layouts/default.vue       사이드바 + 헤더 + 본문
├─ pages/                    주소와 화면 (파일 이름이 곧 주소)
├─ components/
│  ├─ ui/                    shadcn-vue 소스
│  └─ layout/                사이드바, 헤더, 테마 전환, 메뉴 목록(nav.ts)
├─ composables/              여러 화면이 함께 쓰는 로직
├─ features/
│  ├─ cards/, board/         카드 읽기·계산·추가 폼, 보드 칸·카드·필터
│  ├─ dashboard/, stats/     대시보드와 학습 통계 구성 요소
│  ├─ settings/              설정 저장(쿠키)과 프로필 폼
│  ├─ help/                  도움말 페이지의 글(content.ts)
│  ├─ showcase/              컨트롤 예제 (sections/forms·display·overlays·extras)
│  ├─ learn/                 레슨 목록(lessons.ts), 공통 틀(LessonShell.vue), 레슨별 예제
│  └─ jobs/, memos/          주기 작업·메모 화면이 함께 쓰는 조각
└─ lib/
server/                      서버에서만 실행
├─ api/                      REST API (파일 이름이 주소와 메서드)
├─ db/                       테이블 정의(schema.ts), DB 연결(index.ts)
├─ features/                 카드·메모·주기 작업의 DB 접근과 실행
├─ plugins/scheduler.ts      서버가 켜질 때 스케줄러 시작
└─ utils/                    API 공통 함수
shared/                      화면과 서버가 함께 쓰는 타입과 Zod 규칙
```

## 직접 고친 UI 컴포넌트

`app/components/ui/`는 shadcn-vue가 복사해 준 소스입니다. `npx shadcn-vue add`로 다시 받으면 아래 내용이 사라지므로, 받은 뒤 `git diff`로 확인하고 되살려 주세요.

| 컴포넌트                                                                   | 고친 내용                                                                             |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| input, textarea                                                            | 한글을 조합하는 중에도 값이 바로 반영되게 함                                          |
| slider                                                                     | 이름(`aria-label` 등)을 손잡이에 붙이고, 범위 슬라이더용 `thumbLabels` 추가           |
| toggle-group                                                               | 기본 간격과 방향                                                                      |
| calendar                                                                   | 월·연도 선택을 일반 select로 단순하게 바꾸고 이름을 붙임                              |
| range-calendar                                                             | 두 달 제목을 "2026년 12월 - 2027년 1월" 순서로 표시                                   |
| command                                                                    | `autoFocus` 끄기, 그룹 제목 모양, 비활성 항목, 대화상자 속성 전달                     |
| dialog                                                                     | 닫기 버튼 속성이 DOM으로 새지 않게 함                                                 |
| sidebar                                                                    | 모바일 판별을 `useIsMobile`로 바꿔 서버와 첫 화면이 같게 함, 그룹 버튼을 `button`으로 |
| badge                                                                      | 기본 태그를 `span`으로 (문단 안에 넣을 수 있게)                                       |
| separator                                                                  | 가로·세로 모양이 적용되지 않던 문제                                                   |
| chart                                                                      | 툴팁에 값 0도 표시                                                                    |
| table                                                                      | 행에 `hover-row` 적용                                                                 |
| attachment                                                                 | 빠진 import 추가                                                                      |
| attachment, button-group, code-block, marker, trace                        | 역슬래시 때문에 적용되지 않던 Tailwind 클래스                                         |
| dialog, sheet, pagination, command, code-block, carousel, sidebar, spinner | 화면과 스크린 리더 문구를 한국어로                                                    |
| direction                                                                  | shadcn-vue에 없어서 직접 만듦                                                         |
