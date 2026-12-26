import { inject, type InjectionKey, type Ref } from "vue";

export type StudyPrefs = { unit: Ref<"minutes" | "hours">; showDone: Ref<boolean> };

// 1. 통로 만들기. InjectionKey에 타입을 적어 두면 꺼내는 쪽에서도 타입을 안다.
export const studyPrefsKey: InjectionKey<StudyPrefs> = Symbol("study-prefs");

/** 3. 꺼내 쓰는 쪽. 감싸는 것을 잊었을 때 원인을 바로 알 수 있게 함수로 감싸 둔다. */
export function useStudyPrefs() {
  const prefs = inject(studyPrefsKey, null);
  if (!prefs) throw new Error("useStudyPrefs는 <StudyPrefsProvider> 안에서만 쓸 수 있어요.");
  return prefs;
}
