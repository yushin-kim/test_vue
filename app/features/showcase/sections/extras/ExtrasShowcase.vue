<script setup lang="ts">
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import AttachmentDemo from "./AttachmentDemo.vue";
import BubbleDemo from "./BubbleDemo.vue";
import CodeBlockDemo from "./CodeBlockDemo.vue";
import CodeBlockStreamDemo from "./CodeBlockStreamDemo.vue";
import DirectionDemo from "./DirectionDemo.vue";
import MarkerDemo from "./MarkerDemo.vue";
import MessageDemo from "./MessageDemo.vue";
import MessageScrollerDemo from "./MessageScrollerDemo.vue";
import QuestionnaireDemo from "./QuestionnaireDemo.vue";
import TraceDemo from "./TraceDemo.vue";
</script>

<!-- "신규·기타" 그룹. 섹션 제목과 설명만 두고, 예제는 같은 폴더의 *Demo.vue로 나눴다. -->
<template>
  <div class="space-y-12">
    <ShowcaseSection
      id="attachment"
      title="Attachment"
      description="채팅 입력창이나 메시지에 붙인 파일을 아이콘·이름·크기와 업로드 상태(업로드 중, 분석 중, 오류 등)로 보여 주는 첨부 파일 카드예요."
    >
      <AttachmentDemo />
    </ShowcaseSection>

    <ShowcaseSection
      id="bubble"
      title="Bubble"
      description="채팅 화면의 말풍선으로, 색 변형(variant)과 좌우 정렬, 묶음(BubbleGroup), 반응 배지(BubbleReactions)를 제공해요."
    >
      <BubbleDemo />
    </ShowcaseSection>

    <ShowcaseSection
      id="code-block"
      title="Code Block"
      description="코드를 줄 번호·강조 줄·추가/삭제 줄 표시·복사 버튼과 함께 보여 주는 블록으로, 하이라이트는 shiki(components/ui/code-block/highlighter.ts)로 따로 입혀요."
    >
      <CodeBlockDemo />
      <DemoRow label="스트리밍 (클라이언트 · useHighlightedCode 컴포저블)" class="flex-col items-stretch">
        <CodeBlockStreamDemo />
      </DemoRow>
    </ShowcaseSection>

    <ShowcaseSection
      id="marker"
      title="Marker"
      description="대화 흐름 사이에 끼워 넣는 한 줄짜리 안내 표시로, 날짜 구분선이나 '도우미가 참여했어요' 같은 시스템 알림에 써요."
    >
      <MarkerDemo />
    </ShowcaseSection>

    <ShowcaseSection
      id="message"
      title="Message"
      description="말풍선(Bubble) 바깥 틀로, 아바타·보낸 사람 이름(헤더)·시간(푸터)과 보낸 쪽에 따른 좌우 배치를 잡아 주는 채팅 한 줄 레이아웃이에요."
    >
      <MessageDemo />
    </ShowcaseSection>

    <ShowcaseSection
      id="message-scroller"
      title="Message Scroller"
      description="채팅 목록 스크롤을 관리하는 컨테이너로, 새 메시지가 오면 따라 내려가고 위로 올려 보면 '맨 아래로' 버튼을 띄워 줘요."
    >
      <MessageScrollerDemo />
    </ShowcaseSection>

    <ShowcaseSection
      id="questionnaire"
      title="Questionnaire"
      description="문항을 한 번에 하나씩 보여 주는 단계형 설문·퀴즈 폼으로, 진행 표시·필수 검사·건너뛰기·키보드 단축키(A, B, C…)를 기본으로 지원해요."
    >
      <QuestionnaireDemo />
    </ShowcaseSection>

    <ShowcaseSection
      id="trace"
      title="Trace"
      description="AI 도우미가 답을 만들며 거친 작업 단계(검색, 읽기, 생성)를 진행 중·실패·대기 상태와 함께 나열하고, 단계를 펼쳐 자세한 내용을 볼 수 있게 하는 목록이에요."
    >
      <TraceDemo />
    </ShowcaseSection>

    <ShowcaseSection
      id="direction"
      title="Direction"
      description="아랍어·히브리어처럼 오른쪽에서 왼쪽으로 쓰는(RTL) 화면을 위해 하위 Reka UI 컴포넌트에 글쓰기 방향을 알려 주는 Provider와 useDirection 컴포저블이에요."
    >
      <DirectionDemo />
    </ShowcaseSection>
  </div>
</template>
