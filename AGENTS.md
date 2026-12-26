# 프로젝트 규칙

- 이 폴더에서만 작업한다. 옆의 `test-react`는 참고용이며 고치지 않는다.
- UI는 루트의 `DESIGN.md`를 따른다. 색·간격은 토큰 클래스만 쓰고 hex나 임의 값(`[...]`)은 쓰지 않는다.
- 호버 효과는 `app/assets/css/main.css`의 공통 유틸리티(`hover-card`, `hover-row`, `hover-accent`, `hover-text`)를 쓴다.
- 전환 시간 기본값이 120ms이므로 `transition-*`에 `duration-*`을 붙이지 않는다. 200ms가 필요한 패널만 `duration-200`.
- 컴포넌트는 자동 등록하지 않는다. `import Button from ...`처럼 파일마다 불러온다. Vue·Nuxt 함수(`ref`, `useFetch` 등)는 자동 import를 쓴다.
- Tailwind 클래스 문자열 안에 `\'`를 쓰지 않는다. Tailwind가 역슬래시까지 읽어 규칙이 만들어지지 않는다. 바깥 따옴표를 백틱으로 바꾼다.
- `npx shadcn-vue add`로 컴포넌트를 다시 받으면 직접 고친 내용이 사라진다. `docs/DEV_ENV.md`의 "직접 고친 UI 컴포넌트"를 먼저 확인한다.
- DB 마이그레이션은 `test-react`가 관리한다. 여기서 `drizzle-kit generate`나 `migrate`를 실행하지 않는다.
- DB에 닿는 코드는 `server/features/*/queries.ts`(주기 작업은 `runner.ts` 포함)에만 둔다. 요청 본문은 Zod로 검사한다.
- 마친 뒤에는 `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run build`를 돌린다.
