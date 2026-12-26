<script setup lang="ts">
import { ref } from "vue";
import { RotateCwIcon, TrophyIcon } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";
import type { QuestionnaireItemDefinition } from "@/components/ui/questionnaire";

// items는 문항·보기 순서를 알려 주는 정의다. 키보드 단축키(A, B, C...)가 이 순서로 붙는다.
const ITEMS: QuestionnaireItemDefinition[] = [
  {
    name: "q1",
    required: true,
    choices: [{ value: "a" }, { value: "b" }, { value: "c" }, { value: "d" }],
  },
  {
    name: "q2",
    required: true,
    choices: [{ value: "a" }, { value: "b" }, { value: "c" }, { value: "d" }],
  },
  {
    name: "q3",
    required: true,
    choices: [{ value: "a" }, { value: "b" }, { value: "c" }],
  },
  { name: "q4" },
];

type Result = { score: number; total: number; memo: string };

const result = ref<Result | null>(null);

function handleSubmit(event: Event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget as HTMLFormElement);
  const q2 = data.getAll("q2").map(String).sort().join(",");
  let score = 0;
  if (data.get("q1") === "b") score += 1;
  if (q2 === "a,c") score += 1;
  if (data.get("q3") === "c") score += 1;
  result.value = { score, total: 3, memo: String(data.get("q4") ?? "").trim() };
}
</script>

<template>
  <Questionnaire :items="ITEMS" shortcuts="letters" class="max-w-xl" @submit="handleSubmit" @reset="result = null">
    <QuestionnaireProgress v-slot="{ current, total }">
      {{ total ? `${current} / ${total} 문항` : "" }}
    </QuestionnaireProgress>

    <QuestionnaireItem name="q1" required>
      <QuestionnaireTitle>ref()가 돌려주는 값은 무엇인가요?</QuestionnaireTitle>
      <QuestionnaireDescription>하나만 고르세요. 키보드 A~D로도 고를 수 있어요.</QuestionnaireDescription>
      <QuestionnaireChoices>
        <QuestionnaireChoice value="a">현재 상태 값 하나</QuestionnaireChoice>
        <QuestionnaireChoice value="b">.value로 값을 읽고 쓰는 반응형 객체</QuestionnaireChoice>
        <QuestionnaireChoice value="c">값을 바꾸는 함수 하나</QuestionnaireChoice>
        <QuestionnaireChoice value="d">Promise</QuestionnaireChoice>
      </QuestionnaireChoices>
      <QuestionnaireError>답을 하나 골라 주세요.</QuestionnaireError>
    </QuestionnaireItem>

    <QuestionnaireItem name="q2" required multiple>
      <QuestionnaireTitle>컴포저블 규칙에 맞는 것을 모두 고르세요.</QuestionnaireTitle>
      <QuestionnaireDescription>여러 개를 고를 수 있어요.</QuestionnaireDescription>
      <QuestionnaireChoices>
        <QuestionnaireChoice value="a">script setup 최상위에서 컴포저블을 부른다</QuestionnaireChoice>
        <QuestionnaireChoice value="b">setTimeout 콜백 안에서 나중에 컴포저블을 부른다</QuestionnaireChoice>
        <QuestionnaireChoice value="c">컴포저블 이름은 use로 시작한다</QuestionnaireChoice>
        <QuestionnaireChoice value="d">컴포넌트와 상관없는 일반 함수에서 컴포저블을 부른다</QuestionnaireChoice>
      </QuestionnaireChoices>
      <QuestionnaireError>하나 이상 골라 주세요.</QuestionnaireError>
    </QuestionnaireItem>

    <QuestionnaireItem name="q3" required>
      <QuestionnaireTitle>watchEffect의 정리(cleanup) 함수는 언제 실행되나요?</QuestionnaireTitle>
      <QuestionnaireChoices>
        <QuestionnaireChoice value="a">
          처음 렌더링되기 전
          <QuestionnaireChoiceDescription>화면에 그리기 전에 한 번</QuestionnaireChoiceDescription>
        </QuestionnaireChoice>
        <QuestionnaireChoice value="b">
          상태가 바뀔 때마다 렌더링 중에
          <QuestionnaireChoiceDescription>렌더링 함수 안에서 바로</QuestionnaireChoiceDescription>
        </QuestionnaireChoice>
        <QuestionnaireChoice value="c">
          다음 effect 실행 전과 언마운트될 때
          <QuestionnaireChoiceDescription>이전 구독이나 타이머를 정리할 수 있어요</QuestionnaireChoiceDescription>
        </QuestionnaireChoice>
      </QuestionnaireChoices>
      <QuestionnaireError>답을 하나 골라 주세요.</QuestionnaireError>
    </QuestionnaireItem>

    <QuestionnaireItem name="q4">
      <QuestionnaireTitle>아직 헷갈리는 API가 있다면 적어 주세요.</QuestionnaireTitle>
      <QuestionnaireDescription>
        선택 문항이라 건너뛸 수 있어요. 적은 내용은 복습 카드로 만들어요.
      </QuestionnaireDescription>
      <QuestionnaireInput placeholder="예: useTemplateRef" />
    </QuestionnaireItem>

    <QuestionnaireActions>
      <QuestionnairePrevious>이전</QuestionnairePrevious>
      <QuestionnaireSkip>건너뛰기</QuestionnaireSkip>
      <QuestionnaireNext>다음</QuestionnaireNext>
      <QuestionnaireSubmit>제출</QuestionnaireSubmit>
    </QuestionnaireActions>

    <div v-if="result" class="flex flex-wrap items-center gap-3 rounded-lg border bg-muted p-3 text-sm" role="status">
      <TrophyIcon class="size-4 text-muted-foreground" />
      <span>
        {{ result.total }}문항 중 <span class="font-semibold tabular-nums">{{ result.score }}</span>문항 정답{{
          result.memo ? ` · 복습 카드 추가: ${result.memo}` : ""
        }}
      </span>
      <Button type="reset" variant="outline" size="sm" class="ml-auto">
        <RotateCwIcon />
        다시 풀기
      </Button>
    </div>
  </Questionnaire>
</template>
