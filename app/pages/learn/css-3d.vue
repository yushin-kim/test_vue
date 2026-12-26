<script setup lang="ts">
import FlipCardsDemo from "@/features/learn/css-3d/FlipCardsDemo.vue";
import LayersDemo from "@/features/learn/css-3d/LayersDemo.vue";
import StudyTowersDemo from "@/features/learn/css-3d/StudyTowersDemo.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

const goals = [
  "라이브러리 없이 CSS만으로 입체 만들기: `perspective`, `transform-3d`, `translateZ`",
  "각도를 `ref`로 두고, 끌기(포인터 이벤트)와 슬라이더로 같은 상태를 바꾸기",
  "3D를 볼 수 없거나 움직임이 불편한 사람을 위한 글 설명과 키보드 조작 함께 만들기",
];
const files = [
  "app/features/learn/css-3d/StudyTowersDemo.vue",
  "app/features/learn/css-3d/StudyTower.vue",
  "app/features/learn/css-3d/LayersDemo.vue",
  "app/features/learn/css-3d/FlipCard.vue",
];
const tryThis = [
  "`StudyTowersDemo.vue`의 `week` 숫자를 바꿔 보세요. 기둥 높이가 따라 바뀝니다.",
  "`perspective-distant`를 `perspective-near`로 바꾸면 원근감이 어떻게 달라지나요?",
  "`FlipCard.vue`에서 `backface-hidden`을 지우면 무엇이 보이는지 확인해 보세요.",
  "카드를 하나 뒤집으면 나머지는 앞면으로 돌아가게 해 보세요. (상태 끌어올리기)",
];
</script>

<template>
  <LessonShell slug="css-3d" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제 1. 일주일 학습 탑"
      description="그림을 끌어서 돌려 보세요. 기둥 하나는 사각형 다섯 장을 돌려 붙인 것입니다."
    >
      <StudyTowersDemo />
    </LessonExample>
    <LessonExample
      title="예제 2. 화면을 층으로 펼치기"
      description="지금 보는 화면도 파일 여러 개가 겹쳐 만들어집니다. 0px로 줄이면 한 장이 됩니다."
    >
      <LayersDemo />
    </LessonExample>
    <LessonExample title="예제 3. 뒤집는 암기 카드" description="카드를 누르거나 Tab으로 옮겨 Enter를 눌러 보세요.">
      <FlipCardsDemo />
    </LessonExample>
    <LessonExample title="정리. CSS 3D와 WebGL">
      <ul class="list-disc space-y-1 pl-5 text-sm leading-6">
        <li>CSS 3D: 카드, 간단한 상자처럼 평평한 면 몇십 장이면 충분합니다. 글자가 선명하고 설치할 것이 없습니다.</li>
        <li>
          WebGL(Three.js, TresJS): 곡면, 조명, 그림자, 3D 모델 파일이 필요할 때 씁니다. 대신 내려받는 코드가 커집니다.
        </li>
      </ul>
    </LessonExample>
  </LessonShell>
</template>
