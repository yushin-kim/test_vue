import { wait } from "@/features/learn/fake-server";

/** 1초 걸리는 저장을 흉내 낸다 */
export async function saveDone(shouldFail: boolean) {
  await wait(1000);
  if (shouldFail) throw new Error("저장 실패");
}
