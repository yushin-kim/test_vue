import { computed, onMounted, ref, type Ref } from "vue";

/**
 * localStorage에 저장되는 문자열 상태. 새로고침해도 남고, 같은 key를 쓰는 컴포넌트끼리 값이 맞춰진다.
 * key마다 ref를 하나만 만들어 함께 쓰므로, 한 곳에서 바꾸면 모두 바뀐다. (브라우저에서만 만들어진다)
 */
const stores = new Map<string, Ref<string | null>>();

function read(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null; // 브라우저 설정으로 저장소가 막혀 있으면 오류가 난다
  }
}

function storeOf(key: string) {
  let store = stores.get(key);
  if (!store) {
    const created = ref(read(key));
    // 다른 탭에서 바꾼 경우. 앱 전체에서 key마다 한 번만 구독한다. (event.key가 null이면 전체 삭제)
    window.addEventListener("storage", (event) => {
      if (event.key === key || event.key === null) created.value = read(key);
    });
    stores.set(key, created);
    store = created;
  }
  return store;
}

export function useLocalStorage(key: string, initialValue: string) {
  // 서버에는 localStorage가 없다. 서버가 그린 화면과 첫 화면이 같도록, 화면에 붙은 뒤에 저장된 값을 읽는다.
  const mounted = ref(false);
  onMounted(() => (mounted.value = true));

  function save(next: string | null) {
    storeOf(key).value = next;
    try {
      if (next === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, next);
    } catch {
      // 저장하지 못해도 화면은 계속 동작하게 둔다
    }
  }

  /** v-model에 바로 쓸 수 있는 값 */
  const value = computed({
    get: () => (mounted.value ? (storeOf(key).value ?? initialValue) : initialValue),
    set: save,
  });

  return { value, remove: () => save(null) };
}
