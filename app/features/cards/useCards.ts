import { toast } from "vue-sonner";

import { apiErrorMessage } from "@/lib/api-error";

import { statusMeta, type CardStatus, type StudyCard } from "./types";

const CARDS_KEY = "cards";

/** 카드를 바꾼 뒤 부른다. 어느 화면을 보고 있든 그 화면의 목록이 새로 읽힌다. */
export const refreshCards = () => refreshNuxtData(CARDS_KEY);

/** 카드 목록을 읽는다. key가 같으면 여러 컴포넌트가 데이터 하나를 함께 쓴다. */
export function useCards() {
  const { data: cards, error } = useFetch<StudyCard[]>("/api/cards", { key: CARDS_KEY, lazy: true });

  /** 옮기는 중인 카드. 응답이 오기 전에 같은 카드를 또 옮기지 못하게 한다. */
  const moving = ref(new Set<number>());

  const replace = (card: StudyCard) => {
    cards.value = cards.value?.map((c) => (c.id === card.id ? card : c));
  };

  /** 화면을 먼저 바꾸고 서버에 알린다. 실패하면 그 카드만 되돌려서, 그 사이 옮긴 다른 카드는 그대로 둔다. */
  async function moveCard(card: StudyCard, status: CardStatus) {
    if (card.status === status || moving.value.has(card.id)) return;
    moving.value.add(card.id);
    replace({ ...card, status });
    try {
      replace(await $fetch<StudyCard>(`/api/cards/${card.id}/status`, { method: "PATCH", body: { status } }));
    } catch (e) {
      replace(card);
      toast.error(apiErrorMessage(e, `‘${statusMeta[status].label}’ 칸으로 옮기지 못했어요.`), {
        action: { label: "다시 시도", onClick: () => void moveCard(card, status) },
      });
    } finally {
      moving.value.delete(card.id);
    }
  }

  return { cards, error, moving, moveCard };
}
