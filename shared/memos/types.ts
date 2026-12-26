/** API가 JSON으로 돌려주는 메모. 날짜는 JSON에서 문자열이 된다. */
export type MemoJson = { id: number; title: string; done: boolean; createdAt: string; updatedAt: string };
