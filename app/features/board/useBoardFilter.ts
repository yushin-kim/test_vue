import { useDebouncedValue } from "@/composables/useDebouncedValue";
import type { StudyCard } from "@/features/cards/types";

/** 주소에 ?q=a&q=b처럼 여러 번 오면 배열이 된다. 글자가 아니면 없는 것으로 본다. */
const textOf = (value: unknown) => (typeof value === "string" ? value : "");

/** 보드의 검색어와 태그. 주소에 두어서 새로고침하거나 공유해도 같은 화면이 나온다. */
export function useBoardFilter(cards: () => StudyCard[]) {
  const route = useRoute();
  const router = useRouter();

  const setQuery = (changes: { q?: string; tag?: string }) =>
    router.replace({ query: { ...route.query, ...changes }, hash: route.hash });

  const tag = computed({
    get: () => textOf(route.query.tag),
    set: (value) => void setQuery({ tag: value || undefined }),
  });

  // 검색어는 글자마다 주소를 바꾸지 않고, 입력이 멈추면 한 번만 바꾼다. 카드는 입력하는 대로 바로 거른다.
  const q = ref(textOf(route.query.q));
  const settled = useDebouncedValue(q, 300);
  watch(settled, (value) => {
    if (value !== textOf(route.query.q)) void setQuery({ q: value || undefined });
  });
  // 위쪽 검색창이나 뒤로 가기로 주소가 바뀐 경우. 내가 방금 바꾼 것이면 입력칸을 건드리지 않는다.
  watch(
    () => textOf(route.query.q),
    (value) => {
      if (value !== settled.value) q.value = value;
    },
  );

  const filtered = computed(() => {
    const keyword = q.value.trim().toLowerCase();
    return cards().filter(
      (c) =>
        (!tag.value || c.tags.includes(tag.value)) &&
        (!keyword || `${c.title}\n${c.description ?? ""}`.toLowerCase().includes(keyword)),
    );
  });

  const tags = computed(() => [...new Set(cards().flatMap((c) => c.tags))].sort((a, b) => a.localeCompare(b, "ko")));
  const active = computed(() => q.value.trim() !== "" || tag.value !== "");

  return { q, tag, tags, filtered, active };
}
