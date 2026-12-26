import type { JobRunJson } from "#shared/jobs/types";

const seconds = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 1000);

function duration(sec: number) {
  if (sec < 60) return `${sec}초`;
  if (sec < 3600) return `${Math.floor(sec / 60)}분`;
  if (sec < 86400) return `${Math.floor(sec / 3600)}시간`;
  return `${Math.floor(sec / 86400)}일`;
}

export function timeAgo(at: string, now: string) {
  const sec = seconds(at, now);
  return sec < 1 ? "방금" : `${duration(sec)} 전`;
}

export function timeUntil(at: string, now: string) {
  const sec = seconds(now, at);
  return sec < 1 ? "곧" : `${duration(sec)} 뒤`;
}

export function runDuration(run: JobRunJson) {
  if (!run.finishedAt) return "";
  const ms = Date.parse(run.finishedAt) - Date.parse(run.startedAt);
  return ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(1)}초`;
}

export const triggerLabels: Record<JobRunJson["trigger"], string> = {
  schedule: "스케줄러",
  manual: "직접 실행",
  cron: "외부 cron",
};
