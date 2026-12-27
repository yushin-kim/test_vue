import {
  BarChart3,
  Blocks,
  CircleQuestionMark,
  GraduationCap,
  KanbanSquare,
  LayoutDashboard,
  Settings,
} from "@lucide/vue";
import type { LucideIcon } from "@lucide/vue";

import { lessonHref, lessons } from "@/features/learn/lessons";

export type NavItem = { title: string; href: string; icon: LucideIcon };

export const mainNav: NavItem[] = [
  { title: "대시보드", href: "/", icon: LayoutDashboard },
  { title: "컨트롤 예제", href: "/components", icon: Blocks },
  { title: "학습 목차", href: "/learn", icon: GraduationCap },
  { title: "도움말", href: "/help", icon: CircleQuestionMark },
];

/** 아직 만들지 않은 화면. 만들면 mainNav로 옮긴다. */
export const plannedNav: NavItem[] = [
  { title: "보드", href: "/board", icon: KanbanSquare },
  { title: "학습 통계", href: "/stats", icon: BarChart3 },
  { title: "설정", href: "/settings", icon: Settings },
];

export function titleForPath(pathname: string) {
  const lesson = lessons.find((l) => lessonHref(l.slug) === pathname);
  if (lesson) return `학습 · ${lesson.title}`;
  return mainNav.find((item) => item.href === pathname)?.title ?? "StudyBoard";
}
