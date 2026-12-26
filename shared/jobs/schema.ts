import { z } from "zod";

/** 화면에서 고를 수 있는 주기. 서버도 이 값만 받는다. (클라이언트·서버 공용) */
export const intervalOptions = [
  { seconds: 10, label: "10초마다" },
  { seconds: 30, label: "30초마다" },
  { seconds: 60, label: "1분마다" },
  { seconds: 300, label: "5분마다" },
  { seconds: 3600, label: "1시간마다" },
] as const;

export const intervalSchema = z
  .number()
  .refine((v) => intervalOptions.some((o) => o.seconds === v), "고를 수 없는 주기예요.");

export const jobNameSchema = z.string().min(1).max(50);
