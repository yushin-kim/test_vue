<script setup lang="ts">
import AlertSection from "./basic/AlertSection.vue";
import AvatarSection from "./basic/AvatarSection.vue";
import BadgeSection from "./basic/BadgeSection.vue";
import CardSection from "./basic/CardSection.vue";
import EmptySection from "./basic/EmptySection.vue";
import ItemSection from "./basic/ItemSection.vue";
import ProgressSection from "./basic/ProgressSection.vue";
import SeparatorSection from "./basic/SeparatorSection.vue";
import SkeletonSection from "./basic/SkeletonSection.vue";
import SpinnerSection from "./basic/SpinnerSection.vue";
import AspectRatioSection from "./data/AspectRatioSection.vue";
import CarouselSection from "./data/CarouselSection.vue";
import ChartSection from "./data/ChartSection.vue";
import TableSection from "./data/TableSection.vue";
import AccordionSection from "./layout/AccordionSection.vue";
import BreadcrumbSection from "./layout/BreadcrumbSection.vue";
import CollapsibleSection from "./layout/CollapsibleSection.vue";
import PaginationSection from "./layout/PaginationSection.vue";
import ResizableSection from "./layout/ResizableSection.vue";
import ScrollAreaSection from "./layout/ScrollAreaSection.vue";
import SidebarSection from "./layout/SidebarSection.vue";
import TabsSection from "./layout/TabsSection.vue";
</script>

<!-- 표시·레이아웃 그룹. 섹션 순서와 id는 ./toc.ts의 displayToc와 같다. -->
<template>
  <div class="space-y-12">
    <BadgeSection />
    <AvatarSection />
    <CardSection />
    <AlertSection />
    <EmptySection />
    <ItemSection />
    <SeparatorSection />
    <SkeletonSection />
    <SpinnerSection />
    <ProgressSection />
    <TableSection />
    <AspectRatioSection />
    <CarouselSection />
    <ChartSection />
    <AccordionSection />
    <CollapsibleSection />
    <TabsSection />
    <ScrollAreaSection />
    <ResizableSection />
    <BreadcrumbSection />
    <PaginationSection />
    <SidebarSection />
  </div>
</template>
