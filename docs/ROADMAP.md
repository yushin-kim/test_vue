# 다음 학습 로드맵

`/learn`의 레슨 26개를 마친 뒤에 공부할 것을 순서대로 정리합니다. 레슨은 개념을 하나씩 떼어 배우는 연습이고, 여기서는 그 개념을 이어 **StudyBoard를 실제로 쓸 수 있는 앱으로 완성**합니다.

지금 앱에서 비어 있는 곳이 곧 공부할 거리입니다.

- 카드 API와 보드는 있지만 카드 상세 화면(`/cards/[id]`)이 없습니다.
- 보드에서 칸은 옮길 수 있지만 칸 안의 순서는 저장하지 않습니다.
- ‘최근 활동’은 카드의 추가·완료 시각으로 만들어서, 칸을 옮긴 기록은 나오지 않습니다.
- 테스트, 로그인, 배포 설정이 없습니다.

## 한눈에 보기

| 단계                                               | 만들 것                   | 새로 배우는 것                             | 먼저 끝낼 단계 |
| -------------------------------------------------- | ------------------------- | ------------------------------------------ | -------------- |
| [1. 카드를 DB에 연결하기](#1-카드를-db에-연결하기) | 카드 API, 보드, 상세 화면 | API 설계, 동적 주소, 화면 사이 데이터 갱신 | 없음           |
| [2. 테스트](#2-테스트)                             | 단위·API·E2E 테스트       | Vitest, Playwright, 테스트용 DB            | 1              |
| [3. 보드 움직이기](#3-보드-움직이기)               | 카드 끌어 옮기기          | 낙관적 업데이트, 순서 저장, 전환 효과      | 2              |
| [4. Vue 깊이 알기](#4-vue-깊이-알기)               | 필터 상태, 공용 컴포넌트  | 반응성 원리, SSR 상태, Pinia, 디렉티브     | 1              |
| [5. PostgreSQL 깊이 알기](#5-postgresql-깊이-알기) | 활동 기록, 통계, 페이징   | 트랜잭션, 조인, 집계, 인덱스               | 1              |
| [6. 로그인과 보안](#6-로그인과-보안)               | 회원, 내 카드만 보기      | 세션, 인가, CSRF, XSS                      | 2, 5           |
| [7. 성능과 렌더링 방식](#7-성능과-렌더링-방식)     | 느린 곳 찾아 고치기       | 측정, 코드 분할, 캐시, 사전 렌더링         | 5              |
| [8. 배포와 운영](#8-배포와-운영)                   | CI, Docker, 온라인 주소   | 자동 검사, 환경 분리, 로그                 | 2, 6           |

시간이 부족하면 **1 → 2 → 3**까지만 해도 화면부터 DB까지 기능 하나를 혼자 완성하는 연습이 됩니다. 4와 5는 순서를 바꿔도 됩니다.

## 시작 전 점검

막힘없이 답할 수 있으면 1단계로 갑니다. 답이 떠오르지 않는 질문만 해당 레슨으로 돌아가세요.

| 질문                                                                      | 돌아갈 곳                                           |
| ------------------------------------------------------------------------- | --------------------------------------------------- |
| `ref`와 `computed`는 언제 나눠 쓰나?                                      | `/learn/state`, `/learn/list`                       |
| 자식이 props를 직접 바꾸면 왜 안 되나? 대신 어떻게 하나?                  | `/learn/props`                                      |
| `watch`에서 타이머를 정리하지 않으면 무슨 일이 생기나?                    | `/learn/effect`                                     |
| `useFetch`와 `$fetch`는 각각 언제 쓰나?                                   | `/learn/db-crud`, [페이지 흐름](PAGE_FLOW.md)       |
| 화면에서 Zod로 검사했는데 서버에서 또 검사하는 까닭은?                    | `/learn/rest-api`                                   |
| 새로고침할 때와 링크로 이동할 때 `useFetch`는 어디서 실행되나?            | [페이지 흐름 3장](PAGE_FLOW.md)                     |
| 요청 두 개를 연달아 보냈는데 먼저 보낸 것이 늦게 오면 화면은 어떻게 되나? | `/learn/ux-search`, `app/composables/usePolling.ts` |

JavaScript와 TypeScript 기초가 흔들리면 아래 세 가지를 먼저 읽으면 됩니다.

- [Promise와 async/await](https://ko.javascript.info/async), [이벤트 루프](https://ko.javascript.info/event-loop)
- [타입 좁히기](https://www.typescriptlang.org/docs/handbook/2/narrowing.html): `if`로 검사한 뒤 타입이 달라지는 원리
- [제네릭](https://www.typescriptlang.org/docs/handbook/2/generics.html): `usePolling<T>`의 `<T>`를 읽는 법

---

## 1. 카드를 DB에 연결하기

> **상세 화면을 뺀 나머지는 만들어 두었습니다.** 직접 연습하려면 새 브랜치에서 `server/api/cards/`와 `server/features/cards/`를 지우고 다시 만든 뒤 비교해 보세요. 남은 것은 `/cards/[id]` 화면과 404 처리입니다.

메모 레슨에서 배운 구조를 보지 않고 한 번 더 만들어 보는 단계입니다. 메모보다 필드와 규칙이 많아서, 따라 하기만 해서는 끝나지 않습니다.

**배울 것**

- API 설계: 내용 수정(`PUT`)과 상태 변경(`PATCH .../status`)을 나누는 까닭
- 동적 주소 `/cards/[id]`와 없는 카드의 404 처리 (`createError`)
- 헤더의 대화상자에서 저장한 뒤 본문의 목록을 갱신하는 법 (`refreshNuxtData`)
- DB의 모양과 화면의 모양이 다를 때 어디서 바꿀지 정하기

**만드는 순서**

1. API 명세는 `test-spring/README.md`의 ‘카드’ 부분을 그대로 따릅니다. 이미 정해진 규칙을 다른 언어로 구현하는 연습입니다.
2. `shared/cards/schema.ts`에 Zod 규칙을 씁니다. 태그의 공백·빈 값·중복 제거는 `.transform()`으로 합니다.
3. `server/features/cards/queries.ts`를 만들고, `server/api/cards/`에서 부릅니다.
4. `CardForm.vue`에서 `$fetch("/api/cards")`로 저장합니다.
5. `app/pages/index.vue`는 `useFetch`로 카드를 읽고, 계산하는 값은 `computed`로 감쌉니다.
6. `/board`와 `/cards/[id]` 화면을 만듭니다.

**걸리기 쉬운 곳**

- 서버와 브라우저의 시간대가 다르면 ‘오늘’이 달라 화면이 어긋날 수 있습니다. `app/composables/useToday.ts`가 어떻게 막는지 보세요.
- `completedAt`은 상태가 `done`이 될 때 채우고 벗어나면 비웁니다. 이미 `done`인 카드에 다시 `done`을 보내면 처음 시각을 지켜야 합니다.

**완료 기준**

- [ ] 카드를 추가하고 새로고침해도 남아 있고, 추가한 직후 대시보드 숫자도 바뀐다
- [ ] `/cards/999999`를 열면 404 화면이 나온다
- [ ] 같은 요청을 Nuxt(3001)와 Spring(8080)에 보내면 상태 코드와 JSON 모양이 같다

**읽을 것**: [Nuxt 데이터 가져오기](https://nuxt.com/docs/4.x/getting-started/data-fetching), [Nuxt 오류 처리](https://nuxt.com/docs/4.x/getting-started/error-handling), [refreshNuxtData](https://nuxt.com/docs/4.x/api/utils/refresh-nuxt-data)

---

## 2. 테스트

3단계부터는 이미 동작하는 코드를 계속 고칩니다. 고칠 때마다 손으로 다 눌러 보지 않으려면 테스트가 먼저 있어야 합니다.

**배울 것**

- 무엇을 어느 층에서 확인할지 나누기
- 구현이 아니라 사용자가 보는 결과(글자, 역할)로 확인하기
- 서로 영향을 주지 않는 테스트 데이터 만들기

| 층       | 도구               | 이 프로젝트의 첫 대상                                                                      |
| -------- | ------------------ | ------------------------------------------------------------------------------------------ |
| 단위     | Vitest             | `app/features/cards/dates.ts`의 `dueInfo`, `shared/`의 Zod 규칙, `reducer/plan-reducer.ts` |
| 컴포넌트 | `@nuxt/test-utils` | `CardForm.vue`: 제목 없이 제출하면 문구가 보이고 요청을 보내지 않는다                      |
| API      | Vitest             | `test-spring`의 `CardControllerTest.kt`에 있는 경우를 그대로 옮기기                        |
| E2E      | Playwright         | 카드 추가 → 보드에서 확인 → 삭제                                                           |

**걸리기 쉬운 곳**

- **개발 DB(`test_web`)에 테스트를 돌리지 않습니다.** 세 프로젝트가 함께 쓰는 DB입니다. `test_vue_test`처럼 따로 만들고, 테이블은 `test-react` 폴더에서 `DATABASE_URL`만 테스트 DB로 바꿔 마이그레이션합니다.
- 테스트 서버는 `JOB_SCHEDULER=off`로 켭니다. 주기 작업이 끼어들면 결과가 그때그때 달라집니다.
- “3일 이내” 같은 규칙은 경계(3일, 4일, 당일, 하루 지남)를 확인해야 의미가 있습니다.

**완료 기준**

- [ ] `dueInfo`의 부등호를 일부러 바꾸면 테스트가 실패한다
- [ ] 테스트를 두 번 연달아 돌려도 결과가 같고, 개발 DB의 데이터는 그대로다

**읽을 것**: [Vue 테스트 안내](https://vuejs.org/guide/scaling-up/testing.html), [Nuxt 테스트](https://nuxt.com/docs/4.x/getting-started/testing), [Vitest](https://vitest.dev/guide/), [Playwright](https://playwright.dev/docs/intro)

---

## 3. 보드 움직이기

`/learn/ux-optimistic`에서는 체크박스 하나를 먼저 바꿔 보였습니다. 여기서는 목록 두 개와 순서가 함께 바뀝니다.

**배울 것**

- 여러 값이 함께 바뀌는 낙관적 업데이트와 되돌리기
- 순서를 DB에 저장하는 방법 비교: 정수 번호, 간격을 둔 번호, 앞뒤 사이의 값
- `<TransitionGroup>`으로 카드가 자리를 옮기는 움직임 표현하기
- 끌기가 어려운 사용자를 위한 다른 방법 (WCAG 2.2 ‘끌기 동작’)

**만드는 순서**

1. (만들어 둠) 메뉴로 칸을 옮깁니다. 저장과 되돌리기는 `useCards.ts`의 `moveCard`에 있습니다.
2. (만들어 둠) 끌어서 옮깁니다. `board.vue`가 1번의 `moveCard`를 그대로 부릅니다.
3. 같은 칸 안의 순서를 저장합니다. `cards`에 열을 추가하는 일이므로 `test-react`에서 마이그레이션합니다.
4. 이동 애니메이션을 넣고, ‘동작 줄이기’ 설정을 켠 사용자에게는 끕니다.

**걸리기 쉬운 곳**

- 빠르게 두 번 옮겼는데 첫 요청만 실패하면 어디로 되돌려야 할까요? 저장해 둔 이전 화면으로 통째로 되돌리면 두 번째 이동까지 사라집니다.
- 새 열에는 기본값을 주거나 `null`을 허용합니다. 그렇지 않으면 그 열을 모르는 `test-spring`의 카드 추가가 실패합니다.
- HTML 기본 끌어 놓기는 터치 화면에서 기대대로 동작하지 않는 경우가 많습니다. 휴대폰에서도 확인하세요.

**완료 기준**

- [ ] 개발자 도구에서 네트워크를 느리게 해도 바로 움직이고, 오프라인이면 되돌아가며 알려 준다
- [ ] 마우스 없이 키보드만으로 카드를 다른 칸으로 옮길 수 있다
- [ ] 이동 흐름의 E2E 테스트가 통과한다

**읽을 것**: [TransitionGroup](https://vuejs.org/guide/built-ins/transition-group.html), [HTML 끌어 놓기 API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API), [WCAG 끌기 동작](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)

---

## 4. Vue 깊이 알기

지금까지 쓰던 기능이 왜 그렇게 동작하는지 이해하는 단계입니다. 읽기만 하지 말고 항목마다 작은 예제를 만들어 보세요.

| 주제                       | 해 볼 것                                                                                        |
| -------------------------- | ----------------------------------------------------------------------------------------------- |
| 반응성 원리                | `Proxy`로 20줄짜리 `reactive`와 `effect`를 만들고, 구조분해하면 반응성이 끊기는 까닭을 설명하기 |
| SSR과 전역 상태            | 파일 맨 위에 `ref`를 두면 접속자끼리 값이 섞이는 까닭을 확인하고 `useState`로 고치기            |
| Pinia                      | 보드 필터를 `useState`, URL, Pinia로 각각 만들어 비교하고 하나를 고른 까닭 적기                 |
| 슬롯 깊이 쓰기             | 행 모양을 바깥에서 정하는 표 컴포넌트를 `generic`과 범위 슬롯(scoped slot)으로 만들기           |
| 사용자 지정 디렉티브       | 바깥을 누르면 닫히는 `v-click-outside`를 만들고 정리까지 하기                                   |
| 비동기 컴포넌트, KeepAlive | 탭을 옮겨도 입력이 남게 하고, 처음 열 때만 코드를 받는지 Network 탭으로 확인하기                |
| 반응성 끄기                | 카드 5,000개로 `ref`와 `shallowRef`의 갱신 시간을 비교하기                                      |

**생각해 볼 질문**: `app/composables/useLocalStorage.ts`는 파일 맨 위에 `Map`을 두고도 접속자끼리 값이 섞이지 않습니다. 왜일까요?

**상태를 어디에 둘지 고르는 기준**

```
새로고침하거나 공유해도 남아야 하나?  → URL
서버에서 온 데이터인가?               → useFetch (따로 복사해 두지 않는다)
한 컴포넌트에서만 쓰나?               → ref
가까운 자식 몇 개가 함께 쓰나?        → props, provide / inject
앱 곳곳에서 쓰는 단순한 값인가?       → useState
값과 바꾸는 규칙이 함께 커졌나?       → Pinia
```

**완료 기준**

- [ ] 보드 필터가 걸린 주소를 새 창에 붙여 넣어도 같은 화면이 나온다
- [ ] 위 생각해 볼 질문에 코드를 가리키며 답할 수 있다

**읽을 것**: [반응성 깊이 알기](https://vuejs.org/guide/extras/reactivity-in-depth.html), [Nuxt 상태 관리](https://nuxt.com/docs/4.x/getting-started/state-management), [Nuxt에서 Pinia 쓰기](https://pinia.vuejs.org/ssr/nuxt.html), [슬롯](https://vuejs.org/guide/components/slots.html), [사용자 지정 디렉티브](https://vuejs.org/guide/reusability/custom-directives.html), [KeepAlive](https://vuejs.org/guide/built-ins/keep-alive.html)

---

## 5. PostgreSQL 깊이 알기

메모에서는 테이블 하나에 한 줄씩 넣고 뺐습니다. 이제 테이블을 잇고, 여러 변경을 한 번에 묶고, 데이터가 많을 때를 봅니다.

| 주제          | 이 프로젝트에서 만들 것                                                                    |
| ------------- | ------------------------------------------------------------------------------------------ |
| 관계와 조인   | 카드의 변경 기록 테이블 `card_events`를 만들고, 대시보드 ‘최근 활동’에 칸 이동도 보여 주기 |
| 트랜잭션      | 카드 상태 변경과 기록 추가를 묶어, 한쪽만 저장되는 일이 없게 하기                          |
| 집계          | 브라우저에서 세는 주간 차트(`summary.ts`)를 SQL 집계로 바꾸고 결과가 같은지 비교하기       |
| 페이지 나누기 | 전체를 읽는 `listMemos()`를 커서 방식으로 바꾸고 ‘더 보기’ 붙이기                          |
| 인덱스        | 카드 10만 개를 넣고 `EXPLAIN ANALYZE`로 인덱스 전후 비교하기                               |
| 동시 수정     | 두 탭에서 같은 카드를 고칠 때 나중 저장이 앞의 것을 덮어쓰지 않게 하기                     |

**걸리기 쉬운 곳**

- 테이블 변경은 모두 `test-react`에서 하고 `server/db/schema.ts`에 옮깁니다. ([순서](PAGE_FLOW.md))
- `test-spring`이 카드를 바꾸면 `card_events`에 기록이 남지 않습니다. 앱 코드로 남길지 DB 트리거로 남길지 비교해 보세요.
- 주간 집계는 시간대를 정해야 합니다. UTC로 자르면 한국의 월요일 오전 9시 전에 끝낸 카드가 지난주로 들어갑니다.
- 10만 개를 넣는 실험은 개발 DB가 아닌 2단계의 테스트 DB에서 합니다. 데이터가 적으면 인덱스를 만들어도 쓰지 않는 것이 정상입니다.
- 제목 중간의 글자를 찾는 `ILIKE '%글자%'`에는 일반 인덱스가 쓰이지 않습니다. `pg_trgm`을 찾아보세요.

이미 있는 좋은 예제도 읽어 보세요. `server/features/jobs/queries.ts`의 `claimDueJobs`는 확인과 변경을 SQL 한 문장으로 묶어 서버 두 대가 같은 작업을 가져가지 못하게 합니다.

**완료 기준**

- [ ] 기록 추가에서 일부러 오류를 내면 카드 상태도 바뀌지 않는다
- [ ] `EXPLAIN ANALYZE` 결과에서 `Seq Scan`과 `Index Scan`의 차이를 설명할 수 있다

**읽을 것**: Drizzle [조인](https://orm.drizzle.team/docs/joins) · [트랜잭션](https://orm.drizzle.team/docs/transactions) · [커서 페이징](https://orm.drizzle.team/docs/guides/cursor-based-pagination), PostgreSQL [EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) · [인덱스](https://www.postgresql.org/docs/current/indexes.html) · [격리 수준](https://www.postgresql.org/docs/current/transaction-iso.html) · [pg_trgm](https://www.postgresql.org/docs/current/pgtrgm.html)

---

## 6. 로그인과 보안

라이브러리를 붙이기 전에 세션이 무엇인지 먼저 직접 만들어 봅니다. 그래야 라이브러리가 무엇을 대신해 주는지 보입니다.

**배울 것**

- 인증(누구인가)과 인가(해도 되는가)의 차이
- 비밀번호 해시, 세션 쿠키의 `HttpOnly` · `Secure` · `SameSite`
- 화면을 가리는 것과 데이터를 지키는 것의 차이

**만드는 순서**

1. `users` 테이블을 만들고 비밀번호는 `node:crypto`의 `scrypt`로 해시합니다.
2. Nitro에서 바로 쓸 수 있는 `useSession`으로 로그인 상태를 암호화된 쿠키에 담습니다.
3. `app/middleware/`에서 로그인하지 않은 사용자를 로그인 화면으로 보냅니다.
4. 카드 API의 **모든 쿼리**에 소유자 조건을 넣습니다.
5. 같은 일을 하는 [nuxt-auth-utils](https://nuxt.com/modules/auth-utils)와 비교합니다. 실제 서비스라면 검증된 라이브러리를 씁니다.

**걸리기 쉬운 곳**

- 3번의 화면 미들웨어는 편의 기능이지 보안이 아닙니다. `/api/cards`를 직접 부르면 거치지 않으므로 4번이 꼭 필요합니다.
- `cards`에 소유자 열을 필수로 넣으면 `test-spring`이 카드를 추가하지 못합니다. `null`을 허용하는 열로 시작하세요.
- `useSession`의 쿠키는 `HttpOnly`와 `Secure`가 기본으로 켜져 있지만 `SameSite`는 정해져 있지 않습니다. `cookie: { sameSite: "lax" }`를 직접 넣으세요.
- 암호화된 쿠키만으로 만든 세션은 서버에서 하나만 골라 끊기 어렵습니다. ‘모든 기기에서 로그아웃’이 필요하면 무엇을 DB에 두어야 할까요?

**이 프로젝트에서 직접 점검할 것**

- [ ] `isCrossSite` 검사는 메모와 카드의 `POST`에만 있습니다. `PATCH`와 `DELETE`에는 왜 없어도 되는지, 로그인을 붙인 뒤에도 그런지 확인하기
- [ ] API가 DB 오류 원문을 그대로 돌려줍니다(`dbErrorMessage`). 학습용으로 둔 것이니 공개하기 전에 바꾸기
- [ ] 카드 제목에 `<img src=x onerror=alert(1)>`을 저장해도 글자로만 보이는지, `v-html`이라면 어떻게 되는지 비교하기
- [ ] 로그인을 계속 틀릴 때 시도 횟수를 제한하기

**완료 기준**

- [ ] A로 로그인해 B의 카드 번호로 조회·수정·삭제를 보내면 모두 404가 나온다 (API 테스트로 확인)

**읽을 것**: [Nuxt 미들웨어](https://nuxt.com/docs/4.x/directory-structure/app/middleware), OWASP [세션 관리](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) · [인가](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [CSRF 방지](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)

---

## 7. 성능과 렌더링 방식

**먼저 재고, 가장 느린 것 하나만 고치고, 다시 잽니다.** 개발 서버는 원래 느리므로 `npm run build`와 `npm run start`로 켠 뒤에 잽니다.

| 주제               | 해 볼 것                                                                                        |
| ------------------ | ----------------------------------------------------------------------------------------------- |
| 측정               | Lighthouse로 `/`와 `/components`를 재고 LCP, INP, CLS가 무엇을 뜻하는지 정리하기                |
| 받는 코드 줄이기   | `npx nuxt analyze`로 큰 묶음을 찾고, 차트나 예제를 화면에 보일 때 불러오기                      |
| 렌더링 방식 고르기 | `routeRules`로 내용이 바뀌지 않는 레슨은 미리 만들고, 대시보드는 요청할 때 만들기               |
| 서버 캐시          | 통계 API를 `defineCachedEventHandler`로 캐시하고, 카드를 바꾼 뒤 언제 새 값이 보이는지 확인하기 |
| 긴 목록            | 카드 5,000개를 그대로 그릴 때와 보이는 부분만 그릴 때(가상 스크롤) 비교하기                     |

**걸리기 쉬운 곳**

- 로그인한 사용자마다 다른 응답을 공용으로 캐시하면 남의 카드가 보입니다. 캐시 키에 무엇이 들어가는지 먼저 확인하세요.
- Nitro 공식 문서는 새 버전(v3)을 기준으로 설명하기도 합니다. 이 프로젝트의 Nuxt 4는 Nitro 2를 쓰므로 함수 이름과 설정이 다를 수 있습니다.

**완료 기준**

- [ ] 고치기 전과 후의 숫자를 같은 조건에서 재어 적었고, 무엇 때문에 빨라졌는지 설명할 수 있다

**읽을 것**: [Nuxt 렌더링 방식](https://nuxt.com/docs/4.x/guide/concepts/rendering), [Nuxt 성능](https://nuxt.com/docs/4.x/guide/best-practices/performance), [Vue 성능](https://vuejs.org/guide/best-practices/performance.html), [Web Vitals](https://web.dev/articles/vitals)

---

## 8. 배포와 운영

**만드는 순서**

1. **CI**: GitHub Actions에서 push할 때마다 typecheck, lint, format:check, build, 테스트를 돌립니다. 테스트용 PostgreSQL도 함께 띄웁니다.
2. **Docker**: 앱과 DB를 `docker compose up` 한 번으로 켭니다. 비밀 값은 이미지에 넣지 않습니다.
3. **온라인 배포**: 계속 켜 두는 서버와 서버리스 중 하나를 고릅니다.
4. **운영**: `/api/health`를 만들고, 요청마다 번호를 붙여 로그에서 한 요청을 따라갈 수 있게 합니다.

**걸리기 쉬운 곳**

- 서버리스에서는 서버 안의 스케줄러가 돌지 않습니다. `JOB_SCHEDULER=off`로 두고 `/api/cron/{name}`을 외부에서 부릅니다. (`/learn/cron-api`)
- `nuxt.config.ts`의 공개 설정 `projectRoot`에는 빌드한 컴퓨터의 폴더 경로가 들어갑니다. ‘코드 보기’ 링크용이므로 배포할 때는 비우고 링크도 숨기세요.
- 새 코드가 새 열을 쓰면 마이그레이션이 먼저 나가야 합니다. 반대로 열을 지울 때는 코드가 먼저입니다.

**완료 기준**

- [ ] 타입 오류가 있는 코드를 올리면 CI가 실패한다
- [ ] 휴대폰에서 인터넷 주소로 접속해 카드를 추가할 수 있다
- [ ] DB를 끄면 `/api/health`가 실패를 알리고, 다시 켜면 앱을 다시 시작하지 않아도 회복된다

**읽을 것**: [Nuxt 배포](https://nuxt.com/docs/4.x/getting-started/deployment), [GitHub Actions로 Node.js 검사하기](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs), [Docker Compose](https://docs.docker.com/compose/)

---

## 더 해 볼 만한 것

필수는 아닙니다. 관심 가는 것만 고르세요.

| 주제               | 이 프로젝트에서 해 볼 것                                                                                                                                                                    | 필요한 단계 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 실시간 갱신        | 작업 관리 화면의 3초 폴링을 [SSE](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)로 바꾸기. 다른 서버가 바꾼 것까지 알려면 PostgreSQL `LISTEN` / `NOTIFY`가 필요합니다 | 5           |
| 접근성 자동 검사   | [Playwright와 axe](https://playwright.dev/docs/accessibility-testing)로 전체 화면을 검사하고, 자동으로 못 찾는 문제는 스크린 리더로 확인하기                                                | 2           |
| 백엔드 바꿔 끼우기 | 화면은 그대로 두고 카드 API만 `test-spring`(8080)으로 돌려, 같은 화면이 동작하는지 보기                                                                                                     | 1           |
| React와 비교       | 1~3단계를 `test-react`에서도 만들고, 코드 양과 헷갈린 지점을 비교해 적기                                                                                                                    | 3           |

**지금은 미뤄도 되는 것** (2026년 12월에 확인)

- **Vue 3.6 Vapor Mode**: 가상 DOM을 거치지 않는 새 방식입니다. 마지막으로 확인한 10월 자료에서는 아직 정식 버전 전(RC)이었습니다. 4단계를 마친 뒤 [릴리스 목록](https://github.com/vuejs/core/releases)에서 정식 출시를 확인하고 보세요.
- **Nuxt 5**: 확인한 자료에서는 알파 단계였습니다. 서버 쪽(Nitro 3, h3 2)이 크게 바뀌므로, 정식 출시 뒤에 [업그레이드 안내](https://nuxt.com/docs/4.x/getting-started/upgrade)를 따라가면 됩니다.
- **마이크로 프런트엔드, GraphQL**: 여러 팀이나 여러 클라이언트가 있을 때 생기는 문제를 풉니다. 지금 규모에서는 얻는 것보다 복잡함이 큽니다.

## 공부하는 방법

1. **완료 기준부터 읽습니다.** 무엇이 되면 끝인지 알고 시작합니다.
2. **먼저 혼자 만들어 봅니다.** 막히면 비슷한 메모 코드를 보고, 그래도 막히면 공식 문서를 봅니다. AI에게는 답 대신 힌트나 리뷰를 부탁하세요.
3. **일부러 망가뜨려 봅니다.** 정리 함수를 지우거나 DB를 끄거나 네트워크를 느리게 합니다. 왜 그 코드가 필요한지 가장 빨리 알게 됩니다.
4. **단계마다 브랜치를 만들고 작게 커밋합니다.** 끝나면 바뀐 점과 헷갈렸던 점을 세 줄로 적습니다.
5. **배운 것을 레슨으로 만듭니다.** `/learn`에 한 페이지로 설명할 수 있으면 이해한 것입니다. 만드는 순서는 [페이지 흐름 7장](PAGE_FLOW.md)에 있습니다.
