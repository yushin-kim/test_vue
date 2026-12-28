# 페이지 흐름

주소 하나를 열었을 때 어떤 파일이 실행되고, 데이터가 화면 → 서버 → DB로 어떻게 오가는지 정리합니다. 설치와 실행 방법은 [DEV_ENV.md](DEV_ENV.md)를 보세요.

이 문서에 나오는 파일은 모두 실제로 있습니다. 학습 페이지 아래쪽 ‘코드 보기’에서 바로 열 수 있습니다.

## 1. 주소와 파일

Nuxt는 **파일 이름이 곧 주소**입니다. `app/pages/`의 `.vue` 파일은 화면이 되고, `server/api/`의 `.ts` 파일은 API가 됩니다. API 파일 이름의 `.get`, `.post`는 메서드이고, `[id]`는 주소의 일부를 값으로 받는다는 뜻입니다.

| 주소                                                        | 파일                         | 내용                                 |
| ----------------------------------------------------------- | ---------------------------- | ------------------------------------ |
| `/`                                                         | `app/pages/index.vue`        | 대시보드                             |
| `/board`                                                    | `app/pages/board.vue`        | 보드: 카드 옮기기, 검색, 수정, 삭제  |
| `/cards/3`                                                  | `app/pages/cards/[id].vue`   | 카드 상세. 없는 번호면 404           |
| `/stats`                                                    | `app/pages/stats.vue`        | 학습 통계                            |
| `/settings`                                                 | `app/pages/settings.vue`     | 설정: 프로필, 테마, 미리보기 카드 수 |
| `/components`                                               | `app/pages/components.vue`   | 컨트롤 예제 63개                     |
| `/help`                                                     | `app/pages/help.vue`         | 도움말                               |
| `/learn`                                                    | `app/pages/learn/index.vue`  | 학습 목차                            |
| `/learn/state` ~ `/learn/css-3d`                            | `app/pages/learn/<이름>.vue` | 화면 만들기 레슨 7개                 |
| `/learn/props` ~ `/learn/url-state`                         | `app/pages/learn/<이름>.vue` | Vue 더 배우기 레슨 8개               |
| `/learn/ux-states` ~ `/learn/ux-a11y`                       | `app/pages/learn/<이름>.vue` | UX 다듬기 레슨 5개                   |
| `/learn/db-read`, `/learn/db-crud`, `/learn/rest-api`       | `app/pages/learn/<이름>.vue` | 데이터 다루기 레슨 3개               |
| `/learn/scheduler`, `/learn/job-monitor`, `/learn/cron-api` | `app/pages/learn/<이름>.vue` | 백그라운드 작업 레슨 3개             |

| API                                      | 파일                                                                    |
| ---------------------------------------- | ----------------------------------------------------------------------- |
| `GET`, `POST /api/memos`                 | `server/api/memos/index.get.ts`, `index.post.ts`                        |
| `GET`, `PATCH`, `DELETE /api/memos/{id}` | `server/api/memos/[id].get.ts`, `[id].patch.ts`, `[id].delete.ts`       |
| `POST /api/memos/samples`                | `server/api/memos/samples.post.ts` (예시 메모 넣기)                     |
| `GET`, `POST /api/cards`                 | `server/api/cards/index.get.ts`, `index.post.ts`                        |
| `GET`, `PUT`, `DELETE /api/cards/{id}`   | `server/api/cards/[id]/index.get.ts`, `index.put.ts`, `index.delete.ts` |
| `PATCH /api/cards/{id}/status`           | `server/api/cards/[id]/status.patch.ts` (칸 이동)                       |
| `POST /api/cards/samples`                | `server/api/cards/samples.post.ts` (예시 카드 넣기)                     |
| `GET /api/jobs`                          | `server/api/jobs/index.get.ts` (작업 상태와 최근 기록)                  |
| `PATCH /api/jobs/{name}`                 | `server/api/jobs/[name]/index.patch.ts` (켜기·끄기, 주기)               |
| `POST /api/jobs/{name}/run`              | `server/api/jobs/[name]/run.post.ts` (지금 실행)                        |
| `GET /api/cron/{name}`                   | `server/api/cron/[name].get.ts` (외부 스케줄러용, 비밀 값 필요)         |
| `GET /api/learn/...`                     | `server/api/learn/` (레슨 설명에만 쓰는 API)                            |

레슨 목록과 순서는 `app/features/learn/lessons.ts` 한 곳에서 관리합니다. 사이드바, 헤더 제목, 학습 목차, 이전/다음 버튼이 모두 이 목록을 읽습니다.

## 2. 화면이 겹치는 순서

```
app/app.vue                              툴팁, 토스트, 페이지 제목 규칙
└─ app/layouts/default.vue               사이드바 + 헤더 + 가운데 본문
   ├─ components/layout/AppSidebar.vue   메뉴 (nav.ts, lessons.ts를 읽음)
   ├─ components/layout/SiteHeader.vue   제목, 검색, 테마 전환, "카드 추가"
   └─ <slot /> = 각 페이지               주소마다 바뀌는 본문
      └─ learn/*.vue는 다시 LessonShell.vue로 감쌈
         배울 것 → 예제 → 코드 보기 → 직접 해 볼 것 → 이전/다음
```

주소가 바뀌어도 레이아웃은 그대로 남고 페이지 부분만 바뀝니다. 그래서 사이드바를 접은 상태가 유지됩니다.

## 3. 페이지를 열 때 일어나는 일

### 처음 접속하거나 새로고침할 때

```
브라우저                       Nuxt 서버                                     PostgreSQL
  │ GET /learn/db-read ─────▶ │
  │                           │ 1. 레이아웃과 페이지를 실행
  │                           │ 2. useFetch("/api/memos")를 만나면
  │                           │    네트워크 없이 API 함수를 바로 호출 ─ SELECT ─▶ │
  │                           │                               ◀── 행 목록 ──── │
  │ ◀── 완성된 HTML + 데이터 ── │ 3. 표까지 그린 HTML과, 읽은 데이터를 함께 보냄
  │ 4. JS를 받아 같은 컴포넌트를 한 번 더 실행하고 이벤트를 연결 (하이드레이션)
  │    useFetch는 함께 온 데이터를 쓰므로 다시 요청하지 않음
```

Vue 컴포넌트는 **서버와 브라우저에서 모두 실행됩니다.** React의 서버 컴포넌트처럼 서버에서만 실행되는 컴포넌트가 아닙니다. 그래서 다음 규칙을 지킵니다.

- DB 코드와 비밀 값은 `server/` 안에만 둡니다. 화면은 API를 통해서만 데이터를 받습니다.
- `window`, `localStorage`처럼 브라우저에만 있는 것은 `onMounted` 안에서 씁니다.
- 현재 시각이나 난수처럼 실행할 때마다 달라지는 값을 바로 그리면, 서버와 브라우저의 화면이 달라 하이드레이션 경고가 납니다.

### 사이드바 링크로 이동할 때

`<NuxtLink>`로 이동하면 페이지 전체를 새로 받지 않고 본문만 바꿉니다. 이때 `useFetch`는 브라우저에서 실행되어 `/api/...`로 실제 요청을 보냅니다. 이 프로젝트는 카드 상세를 빼고 `lazy: true`를 써서 먼저 화면을 옮기고, 데이터가 올 때까지 스켈레톤을 보여 줍니다.

## 4. 데이터 흐름 세 가지

세 레슨이 같은 `memos` 테이블을 서로 다른 방법으로 다룹니다. 어느 방법이든 **DB에 닿는 코드는 `server/features/memos/queries.ts` 한 곳**입니다.

```
            화면 (Vue)                          서버                                    DB
 ┌──────────────────────────────┐
 │ ① db-read   useFetch         │ ─┐
 │ ② db-crud   useFetch, $fetch │ ─┼▶ server/api/memos/* ─▶ features/memos/queries.ts ─▶ PostgreSQL
 │ ③ rest-api  fetch            │ ─┘
 └──────────────────────────────┘    (입력 검사: shared/memos/schema.ts, Zod)
```

| 방법       | 언제 실행되나                                          | 어울리는 곳                     |
| ---------- | ------------------------------------------------------ | ------------------------------- |
| `useFetch` | 화면을 열 때. 서버에서 읽은 결과를 브라우저가 이어받음 | 화면에 보여 줄 데이터 읽기      |
| `$fetch`   | 부르는 순간. 실패하면 오류를 던짐                      | 버튼을 눌러 데이터 바꾸기       |
| `fetch`    | 부르는 순간. 상태 코드와 헤더를 직접 다룸              | HTTP를 배울 때, Vue가 아닌 코드 |

### ① 읽기 (`/learn/db-read`)

`MemoTable.vue`가 `useFetch("/api/memos")`로 읽고, `data`와 `error`로 로딩, 오류, 빈 결과, 성공 네 가지 모습을 나눠 그립니다. 새로고침하면 페이지 소스에 메모가 들어 있습니다.

### ② 바꾸기 (`/learn/db-crud`)

```
브라우저                                          서버
 [추가] AddMemoForm.vue
   $fetch("/api/memos", { method: "POST" }) ───▶ index.post.ts: Zod 검사 → createMemo()
   실패: 입력칸 아래에 문구, 쓰던 글은 그대로   ◀── 400 { error }
   성공: refresh() ────────────────────────────▶ index.get.ts: 목록을 다시 읽음

 [체크] / [이름 바꾸기] / [삭제] MemoRow.vue
   $fetch("/api/memos/3", { method: "PATCH" 또는 "DELETE" }) → refresh()
```

React 프로젝트는 여기서 Server Action을 씁니다. Vue에는 없는 기능이라 API와 `refresh()`로 같은 일을 합니다. Server Action이 자동으로 해 주던 ‘다른 사이트에서 온 요청 막기’는 `server/utils/http.ts`의 `isCrossSite`가 맡습니다.

### ③ REST API (`/learn/rest-api`)

`FetchMemoDemo.vue`가 화면이 뜬 뒤(`onMounted`) `fetch`로 직접 부릅니다. 서버에서는 실행되지 않으므로 페이지 소스에는 메모가 없습니다.

| 메서드 | 주소              | 요청 본문                            | 성공                          | 실패                   |
| ------ | ----------------- | ------------------------------------ | ----------------------------- | ---------------------- |
| GET    | `/api/memos`      | 없음                                 | 200 메모 배열 (최신 id 순)    | 500                    |
| POST   | `/api/memos`      | `{ "title": "..." }`                 | 201 새 메모 + `Location` 헤더 | 400, 403 (다른 사이트) |
| GET    | `/api/memos/{id}` | 없음                                 | 200 메모                      | 400 (id 형식), 404     |
| PATCH  | `/api/memos/{id}` | `{ "title"?: "...", "done"?: true }` | 200 바뀐 메모                 | 400, 404               |
| DELETE | `/api/memos/{id}` | 없음                                 | 204                           | 400, 404               |

오류 본문은 모두 `{ "error": "메시지" }` 모양입니다.

### 카드 (`/`, `/board`, `/stats`)

세 화면은 `app/features/cards/useCards.ts`로 같은 카드 목록을 읽고, 숫자는 `summary.ts`에서 계산합니다. API 규칙은 `test-spring`의 카드 API와 같습니다.

```
읽기    useCards() ─ useFetch("/api/cards", { key: "cards" }) ─▶ server/api/cards/ ─▶ features/cards/queries.ts ─▶ PostgreSQL

추가·수정·삭제   $fetch(...) → refreshCards()                      어느 화면에서 바꿔도 보고 있는 화면의 목록을 다시 읽음
칸 이동          화면을 먼저 바꿈 → PATCH /api/cards/{id}/status   실패하면 그 카드만 되돌리고 "다시 시도"를 보여 줌
```

- 헤더의 ‘카드 추가’는 본문과 부모·자식 사이가 아니라서 `refresh`를 넘겨받을 수 없습니다. 그래서 `refreshNuxtData("cards")`로 이름(key)이 같은 데이터를 새로 읽습니다.
- 카드 상세(`/cards/[id]`)는 카드 하나만 `GET /api/cards/{id}`로 읽습니다. 다른 화면과 달리 `lazy`를 쓰지 않고 응답을 기다린 뒤, 없는 카드면 `createError`로 404 화면을 보여 줍니다.
- ‘오늘’과 한 주의 시작은 한국 시간으로 정합니다. (`shared/cards/day.ts`, `app/composables/useToday.ts`)
- 설정(`/settings`)은 DB가 아니라 쿠키에 저장합니다. 서버도 읽을 수 있어서 처음부터 바뀐 이름으로 그립니다.

## 5. 요청 없이 도는 흐름: 주기 작업

주기 작업은 **서버가 켜질 때** 시작해서, 아무도 접속하지 않아도 돕니다.

```
npm run dev / npm run start
 └─ server/plugins/scheduler.ts               서버가 켜질 때 한 번
     └─ server/features/jobs/scheduler.ts     5초마다 확인
         ├─ claimDueJobs()                    시간이 된 작업을 맡고 다음 시각을 예약
         └─ runner.ts  runJob(name, "schedule")
              job_runs에 시작 기록 → definitions.ts의 run() → 성공/실패 기록

[지금 실행] 버튼 ─▶ POST /api/jobs/{name}/run ─▶ runJob(name, "manual")
외부 cron ────────▶ GET /api/cron/{name} ─────▶ runJob(name, "cron")     Authorization: Bearer <CRON_SECRET>

작업 관리 화면 ── 3초마다 GET /api/jobs (app/composables/usePolling.ts) ──▶ 상태와 최근 기록
```

- **겹침 방지**: `job_runs`에는 작업마다 `running` 줄이 하나만 있을 수 있습니다. `test-react` 서버와 함께 켜도 같은 작업이 동시에 두 번 돌지 않습니다.
- **새 작업 추가**: `definitions.ts`의 목록에 하나 추가하고 서버를 다시 켭니다. 두 프로젝트가 DB를 함께 쓰므로 `test-react`의 목록에도 같은 작업을 추가하세요.
- **서버리스 주의**: 요청이 없으면 서버가 잠드는 곳에서는 스케줄러가 돌지 않습니다. `JOB_SCHEDULER=off`로 끄고 외부 cron을 씁니다.

## 6. 계층별 역할 (Next.js, Spring과 비교)

| 계층        | 이 프로젝트                                | test-react                     | Spring에 비유하면  |
| ----------- | ------------------------------------------ | ------------------------------ | ------------------ |
| 화면        | `app/pages/`, `app/features/`              | `app/**/page.tsx`, `features/` | View + 프론트엔드  |
| 요청 받기   | `server/api/`                              | Server Action, `route.ts`      | `@RestController`  |
| 입력 검사   | `shared/*/schema.ts` (Zod)                 | `features/*/schema.ts`         | `@Valid`           |
| DB 접근     | `server/features/*/queries.ts`             | `features/*/queries.ts`        | `@Repository`      |
| 테이블 정의 | `server/db/schema.ts`                      | `src/db/schema.ts`             | `@Entity`          |
| 스키마 변경 | 없음 (`test-react`가 관리)                 | `drizzle/*.sql`                | Flyway / Liquibase |
| 주기 작업   | `server/plugins/`, `server/features/jobs/` | `instrumentation.ts`           | `@Scheduled`       |

## 7. 직접 추가할 때 순서

### 새 레슨

1. `app/pages/learn/<이름>.vue`를 만들고 `LessonShell`로 감쌉니다.
2. 움직이는 예제는 `app/features/learn/<이름>/`에 컴포넌트로 만듭니다.
3. `app/features/learn/lessons.ts`에 한 줄 추가합니다. 메뉴와 목차에 자동으로 나타납니다.

### 새 API

1. `server/api/<자원>/index.get.ts`처럼 메서드를 파일 이름에 넣어 만듭니다.
2. 요청 본문은 Zod로 검사하고, 실패하면 `sendJsonError(event, 400, "...")`를 돌려줍니다.
3. DB 접근은 `queries.ts`의 함수를 부르기만 합니다.

### 테이블이나 열

1. `test-react`에서 `src/db/schema.ts`를 고치고 `npm run db:generate`, `npm run db:migrate`를 실행합니다.
2. 바뀐 정의를 이 프로젝트의 `server/db/schema.ts`에 똑같이 옮깁니다.
3. `queries.ts`에 함수를 추가하고, 필요하면 `shared/`에 검사 규칙을 추가합니다.
