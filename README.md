# test-vue

Vue / Nuxt / PostgreSQL 학습용 프로젝트 (StudyBoard)

[test-react](https://github.com/yushin-kim/test-web)(Next.js)의 기능을 Vue로 다시 만든 프로젝트입니다. 주소가 서로 같아서 두 화면을 나란히 켜 놓고 비교할 수 있습니다.

```powershell
npm install
Copy-Item .env.example .env   # DATABASE_URL을 채운다
npm run dev                   # http://localhost:3001
```

- [개발 환경](docs/DEV_ENV.md): 설치, DB, 실행 방법, 폴더 구조, 직접 고친 UI 컴포넌트
- [페이지 흐름](docs/PAGE_FLOW.md): 주소별 실행 파일, 서버와 브라우저의 역할, 데이터 흐름, 주기 작업
- [다음 학습 로드맵](docs/ROADMAP.md): 레슨을 마친 뒤 공부할 것 8단계와 단계별 완료 기준
- [디자인 기준](DESIGN.md): 색, 글꼴, 간격, 컴포넌트 규칙

## React 프로젝트와 비교

| 하는 일              | test-react                  | test-vue                                     |
| -------------------- | --------------------------- | -------------------------------------------- |
| 프레임워크           | Next.js 16 (App Router)     | Nuxt 4                                       |
| UI 컴포넌트          | shadcn/ui (Radix)           | shadcn-vue (Reka UI)                         |
| 차트                 | Recharts                    | Unovis                                       |
| 상태                 | `useState`, `useReducer`    | `ref`, `reactive`, `computed`                |
| 재사용 로직          | 커스텀 훅 `src/hooks/`      | 컴포저블 `app/composables/`                  |
| 멀리 전달하기        | Context                     | `provide` / `inject`                         |
| 화면을 열 때 DB 읽기 | 서버 컴포넌트에서 바로 조회 | `useFetch` + `server/api/`                   |
| 화면에서 DB 바꾸기   | Server Action               | `$fetch` + `server/api/`, 끝나면 `refresh()` |
| 서버가 켜질 때 할 일 | `instrumentation.ts`        | `server/plugins/`                            |
| 테이블 정의, 쿼리    | Drizzle                     | Drizzle (같은 DB를 함께 씀)                  |
