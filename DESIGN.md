---
version: alpha
name: StudyBoard
description: 학습 계획을 관리하는 칸반 보드. shadcn-vue + Tailwind CSS v4 기반의 차분하고 밀도 있는 업무형 UI.
colors:
  # shadcn-vue CSS 변수와 1:1 대응 (main.css의 :root 값). 다크 모드 값은 Colors 섹션 표 참고.
  background: "#FFFFFF"
  foreground: "#0A0A0A"
  card: "#FFFFFF"
  card-foreground: "#0A0A0A"
  muted: "#F5F5F5"
  muted-foreground: "#737373"
  border: "#E5E5E5"
  input: "#E5E5E5"
  ring: "#4F46E5"
  primary: "#4F46E5"
  primary-foreground: "#FFFFFF"
  secondary: "#F5F5F5"
  secondary-foreground: "#171717"
  accent: "#EEF2FF"
  accent-foreground: "#3730A3"
  destructive: "#DC2626"
  # StudyBoard 전용 상태 색 (main.css에 --status-* 변수로 추가)
  status-todo: "#64748B"
  status-doing: "#2563EB"
  status-done: "#16A34A"
  due-soon: "#D97706"
  overdue: "#DC2626"
typography:
  font-sans: "Pretendard Variable, Pretendard, system-ui, sans-serif"
  font-mono: "JetBrains Mono, ui-monospace, monospace"
  page-title:
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.01em
  section-title:
    fontSize: 18px
    fontWeight: 600
    lineHeight: 28px
  card-title:
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  body:
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  label:
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
  caption:
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
rounded:
  sm: 6px
  md: 8px
  lg: 10px
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  page-max-width: 1280px
  column-width: 320px
motion:
  fast:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  base:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  drag-drop:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  board-column:
    backgroundColor: "{colors.muted}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
    size: "{spacing.column-width}"
  card-item:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
  tag-badge:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.secondary-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
---

# StudyBoard DESIGN.md

이 파일은 StudyBoard의 화면을 만드는 사람과 AI 코딩 에이전트가 함께 따르는 디자인 기준이다. 컴포넌트는 shadcn-vue를 쓰고, 색과 모서리 같은 값은 `app/assets/css/main.css`의 shadcn CSS 변수로 관리한다. 이 문서와 main.css가 다르면 main.css가 기준이며, 이 문서를 함께 고친다.

## Overview

- **성격**: 공부 계획을 매일 여는 개인용 도구. 화려함보다 "한눈에 읽히고 오래 봐도 피곤하지 않은" 화면을 목표로 한다.
- **분위기**: 차분한 무채색 바탕 + 인디고 포인트 한 가지. Linear, Notion 같은 업무형 앱의 밀도.
- **원칙**
  1. 정보가 주인공이다. 장식은 정보의 위계를 돕는 경우에만 쓴다.
  2. 포인트 색은 화면당 "가장 중요한 행동 하나"에만 쓴다 (예: "카드 추가" 버튼).
  3. 상태(할 일/진행 중/완료)는 색만으로 구분하지 않고 텍스트나 아이콘을 함께 쓴다.
  4. shadcn-vue에 있는 컴포넌트는 새로 만들지 않고 그대로 조합한다.

## Colors

토큰 이름은 shadcn-vue CSS 변수 이름과 같다. 코드에서는 Tailwind 클래스(`bg-primary`, `text-muted-foreground`, `border-border`)로만 쓰고, hex 값을 직접 쓰지 않는다.

| 토큰             | 라이트  | 다크    | 쓰는 곳                         |
| ---------------- | ------- | ------- | ------------------------------- |
| background       | #FFFFFF | #0A0A0A | 페이지 바탕                     |
| foreground       | #0A0A0A | #FAFAFA | 기본 글자                       |
| card             | #FFFFFF | #171717 | 카드, 모달                      |
| muted            | #F5F5F5 | #262626 | 칸(Column) 바탕, 비활성 영역    |
| muted-foreground | #737373 | #A3A3A3 | 보조 글자, 날짜, 개수           |
| border           | #E5E5E5 | #262626 | 구분선, 카드 테두리             |
| primary          | #4F46E5 | #818CF8 | 주요 버튼, 선택 상태, 포커스 링 |
| accent           | #EEF2FF | #1E1B4B | 호버, 선택된 메뉴 바탕          |
| destructive      | #DC2626 | #EF4444 | 삭제, 오류                      |

StudyBoard 전용 상태 색은 `main.css`에 `--status-todo`, `--status-doing`, `--status-done`, `--due-soon`, `--overdue`로 추가하고 `@theme`에 등록해 `text-status-doing`처럼 쓴다. 상태 색은 칸 제목 옆 점(8px)과 배지 테두리에만 쓰고, 카드 바탕을 칠하지 않는다.

## Typography

- 글꼴은 한글 가독성을 위해 **Pretendard**를 기본으로 하고, 코드와 숫자 ID에는 mono를 쓴다.
- 한 화면에 쓰는 글자 크기는 최대 4단계(page-title, section-title, body, caption)로 제한한다.
- 카드 제목은 2줄까지 보여 주고 넘치면 말줄임(`line-clamp-2`)한다.
- 숫자(카드 개수, 통계)는 `tabular-nums`로 자리 폭을 맞춘다.

## Layout

- 4px 단위를 쓰며 Tailwind 기본 간격(`gap-2`=8px, `p-3`=12px, `gap-4`=16px)과 맞춘다.
- 페이지 최대 폭은 1280px, 좌우 여백은 모바일 16px / 데스크톱 24px.
- **보드 화면**: 칸 3개를 가로로 배치하고 칸 폭은 320px 고정. 화면이 좁으면 가로 스크롤, 768px 미만에서는 칸을 탭으로 전환한다.
- 칸 안 카드 간격은 8px, 칸 안쪽 여백은 12px.
- 상단 헤더 높이 56px: 왼쪽 로고, 가운데 검색, 오른쪽 "카드 추가" 버튼과 사용자 메뉴.
- 상세 페이지 본문 폭은 최대 720px.

## Elevation & Depth

- 기본은 평면이다. 위계는 그림자보다 바탕색 차이(background → muted → card)와 1px 테두리로 만든다.
- 그림자는 두 경우에만 쓴다: 드래그 중인 카드(`shadow-lg`), 모달·드롭다운(shadcn 기본값).

## Shapes

- 기본 반경은 `--radius: 0.625rem`(10px). 카드와 입력창은 8px, 칸은 10px, 태그 배지는 완전한 원형.
- 아이콘은 @lucide/vue, 크기 16px(본문 옆) / 20px(버튼 단독), 선 두께 기본값.

## Motion & Micro-interaction

- 호버와 포커스 변화는 120ms, 패널 열림과 닫힘은 200ms.
- 카드를 드래그하면 원래 자리에 점선 테두리 자리표시를 남기고, 놓을 때 180ms 안에 자리를 잡는다.
- 보드에서 상세로 갈 때는 View Transitions API(Nuxt `experimental.viewTransition`)로 카드 제목이 이어지게 한다.
- `prefers-reduced-motion`이 켜져 있으면 이동 애니메이션을 끄고 즉시 바꾼다.

### 호버 구현 규칙

`app/assets/css/main.css`에 공통 유틸리티를 정의해 두었다. 화면을 만들 때 `hover:*`를 직접 조합하지 말고 아래에서 고른다.

| 클래스         | 쓰는 곳                                                     | 호버하면                         |
| -------------- | ----------------------------------------------------------- | -------------------------------- |
| `hover-card`   | 클릭·선택 대상이 되는 카드 (통계 카드, 보드 카드)           | 옅은 인디고 배경 + 인디고 테두리 |
| `hover-row`    | 목록 항목, 표 행 같은 줄 단위 요소 (`TableRow`에 기본 적용) | 회색 배경                        |
| `hover-accent` | 칩, 작은 메뉴 항목 같은 강조형 요소                         | 인디고 배경 + 인디고 글자        |
| `hover-text`   | 흐린 글자 링크 (목차, 보조 링크)                            | 글자를 본문 색으로               |

- 네 클래스 모두 키보드 포커스(`focus-visible`)에도 같은 모양을 적용한다.
- 전환 시간 기본값이 120ms라서 `transition-colors`만 쓰고 `duration-*`은 붙이지 않는다. 200ms가 필요한 패널만 `duration-200`.
- 카드 안의 아이콘·제목 같은 자식은 부모에 `group/이름`, 자식에 `transition-colors group-hover/이름:text-primary`처럼 쓴다.
- 다른 화면으로 가는 카드에는 화살표 아이콘을 두고, 호버하면 가는 방향으로 2px(`translate-x-0.5`)만 움직인다.
- 그림자, `scale`, 위로 떠오르기 효과는 쓰지 않는다.
- 호버에만 정보를 숨기지 않는다. 터치 기기에는 호버가 없다.
- `cursor-pointer`는 실제로 눌리는 요소에만 붙인다.

## Voice & Content Strategy

- 화면 문구는 한국어 존댓말, 짧은 명사형 또는 "~하세요" 형. 예: "카드 추가", "아직 카드가 없어요. 첫 학습 주제를 추가해 보세요."
- 버튼은 동사로 시작한다: "저장", "삭제", "칸 이동".
- 오류 문구는 원인과 해결을 함께 쓴다: "제목을 입력해 주세요." / "저장하지 못했어요. 다시 시도해 주세요."
- 날짜는 "12월 5일 (토)", 마감 임박은 "D-2", 지난 마감은 "3일 지남".

## Components

shadcn-vue에서 아래 컴포넌트를 추가해 쓴다: button, card, dialog, input, textarea, label, badge, select, dropdown-menu, tabs, tooltip, sonner(토스트), skeleton, calendar, popover, form 관련 요소.

| 화면 요소       | shadcn-vue 조합                      | 규칙                                                   |
| --------------- | ------------------------------------ | ------------------------------------------------------ |
| 칸(BoardColumn) | div + Badge                          | muted 바탕, 제목 옆 상태 점과 카드 개수                |
| 카드(CardItem)  | Card                                 | 제목, 태그 최대 3개, 마감일. 테두리만 있고 그림자 없음 |
| 카드 추가/수정  | Dialog + Input + Textarea + Calendar | 저장 중에는 버튼 비활성 + "저장 중..."                 |
| 태그            | Badge variant="secondary"            | 한 카드에 최대 3개 표시, 나머지는 "+2"                 |
| 필터 바         | Input + Select + Badge               | 적용된 필터는 지울 수 있는 배지로 표시                 |
| 확인 대화상자   | AlertDialog                          | 삭제처럼 되돌릴 수 없는 동작에만 사용                  |
| 알림            | Sonner 토스트                        | 성공은 짧게, 실패는 "다시 시도" 버튼 포함              |
| 로딩            | Skeleton                             | 카드 모양 스켈레톤 3개. 스피너는 버튼 안에서만         |
| 빈 상태         | 텍스트 + Button                      | 일러스트 없이 한 줄 안내와 행동 버튼                   |

## Do's and Don'ts

**Do**

- shadcn-vue 컴포넌트와 Tailwind 토큰 클래스만 사용한다.
- 모든 상호작용 요소에 키보드 포커스 링(`ring`)이 보이게 한다.
- 라이트와 다크 모드에서 모두 확인한다.
- 버튼과 클릭 영역은 최소 36px 높이를 지킨다.

**Don't**

- hex 색이나 임의 값(`text-[#333]`, `p-[13px]`)을 직접 쓰지 않는다.
- 그라데이션, 유리 효과(backdrop-blur), 큰 그림자를 장식용으로 쓰지 않는다.
- 카드 안에 또 카드를 넣지 않는다.
- 포인트 색 버튼을 한 화면에 두 개 이상 두지 않는다.
- 상태를 색으로만 구분하지 않는다.
- 이모지를 아이콘 대신 쓰지 않는다.
