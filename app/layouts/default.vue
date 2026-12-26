<script setup lang="ts">
import AppSidebar from "@/components/layout/AppSidebar.vue";
import SiteHeader from "@/components/layout/SiteHeader.vue";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

// 사이드바를 접었는지는 쿠키에 저장된다. 서버도 쿠키를 읽어 처음부터 같은 모양으로 그린다.
const sidebarOpen = useCookie<boolean>("sidebar_state", { default: () => true, readonly: true });
</script>

<!-- 사이드바와 헤더를 공유하는 기본 레이아웃. 주소가 바뀌어도 이 부분은 그대로 남고 slot만 바뀐다. -->
<template>
  <SidebarProvider :default-open="sidebarOpen">
    <AppSidebar />
    <!-- min-w-0: 넓은 내용(차트, 표)이 있어도 화면 폭을 넘지 않게 한다 -->
    <SidebarInset class="min-w-0">
      <SiteHeader />
      <div class="mx-auto w-full max-w-7xl flex-1 px-4 py-6 lg:px-6">
        <slot />
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>
