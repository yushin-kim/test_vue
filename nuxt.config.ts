import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  modules: ["@nuxtjs/color-mode", "@nuxt/eslint"],
  css: ["~/assets/css/main.css"],
  vite: { plugins: [tailwindcss()] },

  // 컴포넌트는 자동 등록하지 않고 파일마다 import한다.
  // 어디서 온 컴포넌트인지 코드에 드러나서 따라 읽기 쉽고, test-react와 나란히 비교하기도 좋다.
  components: { dirs: [] },

  // 화면을 옮길 때의 전환 효과(View Transitions). 기본은 끄고, 카드 상세처럼 필요한 페이지만 definePageMeta로 켠다.
  experimental: { viewTransition: true },

  // <html class="dark">로 다크 모드를 켠다 (test-react의 next-themes와 같은 역할)
  colorMode: { classSuffix: "", preference: "system", fallback: "light", disableTransition: true },

  app: {
    viewTransition: false,
    head: {
      htmlAttrs: { lang: "ko", class: "h-full antialiased" },
      bodyAttrs: { class: "min-h-full" },
      title: "StudyBoard",
      meta: [{ name: "description", content: "학습 계획을 관리하는 칸반 보드" }],
      link: [{ rel: "icon", href: "/favicon.ico" }],
    },
  },

  // 학습 페이지의 "코드 보기" 링크가 VS Code로 파일을 열 때 쓰는 프로젝트 폴더 경로
  runtimeConfig: { public: { projectRoot: process.cwd().replaceAll("\\", "/") } },

  // test-react가 3000을 쓰므로 나란히 켤 수 있게 3001을 쓴다
  devServer: { port: 3001 },
  typescript: { strict: true },
  eslint: { config: { stylistic: false } },
  telemetry: false,
  // 켜면 화면 아래에 뜨는 버튼이 사용자 메뉴를 가린다. 컴포넌트 구조를 보고 싶을 때만 true로 바꾼다.
  devtools: { enabled: false },
});
