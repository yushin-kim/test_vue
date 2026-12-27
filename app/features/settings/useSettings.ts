import { z } from "zod";

export const previewCounts = [3, 5, 10] as const;

export const profileSchema = z.object({
  name: z.string().trim().min(1, "이름을 입력해 주세요.").max(20, "이름은 20자까지 쓸 수 있어요."),
  bio: z.string().trim().max(40, "소개는 40자까지 쓸 수 있어요."),
});

// 쿠키는 사용자가 고칠 수 있으므로 읽을 때도 검사한다. 이상한 값은 그 항목만 기본값으로 되돌린다.
const settingsSchema = z.object({
  name: profileSchema.shape.name.catch("yskim"),
  bio: profileSchema.shape.bio.catch("Vue 학습 중"),
  /** 대시보드의 보드 미리보기에서 칸마다 보여 줄 카드 수 */
  previewCount: z.literal(previewCounts).catch(3),
});

export type Settings = z.output<typeof settingsSchema>;

const YEAR = 60 * 60 * 24 * 365;

/**
 * 이 브라우저에만 저장하는 설정. 쿠키에 두면 서버도 읽을 수 있어서, 새로고침할 때 기본값이 잠깐 보였다 바뀌지 않는다.
 * 여러 컴포넌트가 useState의 값 하나를 함께 보므로 저장하면 사이드바도 바로 바뀐다.
 */
export function useSettings() {
  const cookie = useCookie<unknown>("studyboard_settings", { maxAge: YEAR, sameSite: "lax" });
  const settings = useState<Settings>("settings", () => settingsSchema.parse(cookie.value ?? {}));

  function save(changes: Partial<Settings>) {
    settings.value = { ...settings.value, ...changes };
    cookie.value = settings.value;
  }
  return { settings: readonly(settings), save };
}
