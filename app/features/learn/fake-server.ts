/** 서버 응답을 흉내 내는 도우미. 네트워크 속도를 마음대로 정할 수 있어 로딩·오류 화면을 연습하기 좋다. */
export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
