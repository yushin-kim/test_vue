<script setup lang="ts">
import { BookOpenIcon, ChevronRightIcon, ClockIcon } from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { STUDY_CARDS } from "../study-data";
import StatusLabel from "../StatusLabel.vue";

const SIZES = ["default", "sm", "xs"] as const;

const card = STUDY_CARDS[0]!;
</script>

<template>
  <ShowcaseSection
    id="item"
    title="Item"
    description="미디어 · 내용 · 행동을 한 줄로 묶는 목록 행. variant(default/outline/muted)와 size(default/sm/xs)를 지원합니다."
    class="space-y-6"
  >
    <DemoRow label="variant" class="grid gap-2 md:grid-cols-3">
      <Item>
        <ItemContent>
          <ItemTitle>default</ItemTitle>
          <ItemDescription>테두리 없는 기본 행</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>outline</ItemTitle>
          <ItemDescription>테두리가 있는 행</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>muted</ItemTitle>
          <ItemDescription>muted 바탕 행</ItemDescription>
        </ItemContent>
      </Item>
    </DemoRow>

    <DemoRow label="size: default / sm / xs" class="grid gap-2">
      <Item v-for="size in SIZES" :key="size" variant="outline" :size="size">
        <ItemMedia variant="icon">
          <BookOpenIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{{ card.title }}</ItemTitle>
          <ItemDescription>size="{{ size }}"</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">열기</Button>
        </ItemActions>
      </Item>
    </DemoRow>

    <DemoRow label="ItemMedia image · ItemHeader / ItemFooter" class="grid gap-2 md:grid-cols-2">
      <Item variant="outline">
        <ItemMedia variant="image">
          <Avatar class="size-full rounded-sm after:rounded-sm">
            <AvatarFallback class="rounded-sm">김</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>김민지</ItemTitle>
          <ItemDescription>React 19 공식 문서 읽기에 댓글을 남겼어요.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemHeader>
          <StatusLabel :status="card.status" class="text-xs text-muted-foreground" />
          <span class="font-mono text-xs text-muted-foreground">{{ card.id }}</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>{{ card.title }}</ItemTitle>
          <ItemDescription>{{ card.description }}</ItemDescription>
        </ItemContent>
        <ItemFooter>
          <div class="flex gap-1">
            <Badge v-for="tag in card.tags" :key="tag" variant="secondary">{{ tag }}</Badge>
          </div>
          <span class="inline-flex items-center gap-1 text-xs text-due-soon">
            <ClockIcon class="size-3.5" />
            {{ card.dueNote }}
          </span>
        </ItemFooter>
      </Item>
    </DemoRow>

    <DemoRow label="ItemGroup + ItemSeparator · as-child 링크" class="block">
      <ItemGroup class="gap-0 rounded-lg border">
        <template v-for="(c, index) in STUDY_CARDS.slice(0, 3)" :key="c.id">
          <ItemSeparator v-if="index > 0" class="my-0" />
          <Item as-child size="sm" class="rounded-none">
            <a href="#item">
              <ItemContent>
                <ItemTitle>{{ c.title }}</ItemTitle>
                <ItemDescription><StatusLabel :status="c.status" /> · {{ c.due }}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <ChevronRightIcon class="size-4 text-muted-foreground" />
              </ItemActions>
            </a>
          </Item>
        </template>
      </ItemGroup>
    </DemoRow>
  </ShowcaseSection>
</template>
