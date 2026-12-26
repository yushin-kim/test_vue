// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt(
  {
    rules: {
      // 컴포넌트를 전역으로 등록하지 않고 import해서 쓰므로 한 단어 이름(Button, Panel)도 HTML 태그와 헷갈리지 않는다
      "vue/multi-word-component-names": "off",
      // 생략할 수 있는 props(?)는 TypeScript 타입으로 구별한다
      "vue/require-default-prop": "off",
      // .vue 파일에서 <script>와 <script setup>을 함께 쓰면 뒤쪽 import를 잘못 지적한다
      "import/first": "off",
    },
  },
  {
    // shadcn-vue가 만들어 준 원본 코드의 습관은 그대로 둔다
    files: ["app/components/ui/**"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "no-useless-assignment": "off",
    },
  },
);
