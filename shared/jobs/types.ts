/** GET /api/jobs 응답(JSON)의 모양. 날짜는 JSON에서 문자열이 된다. */
export type JobRunJson = {
  id: number;
  jobName: string;
  trigger: "schedule" | "manual" | "cron";
  status: "running" | "success" | "failed";
  message: string | null;
  startedAt: string;
  finishedAt: string | null;
};

export type JobJson = {
  name: string;
  title: string;
  description: string;
  enabled: boolean;
  intervalSeconds: number;
  nextRunAt: string;
  lastRun: JobRunJson | null;
};

export type SchedulerJson =
  | { running: false }
  | {
      running: true;
      startedAt: string;
      lastTickAt: string | null;
      ticks: number;
      lastError: string | null;
      tickMs: number;
    };

export type JobsOverview = {
  /** 서버의 현재 시각. "12초 전" 같은 표시를 이 값 기준으로 계산한다 (브라우저 시계가 틀려도 안전) */
  now: string;
  scheduler: SchedulerJson;
  jobs: JobJson[];
  runs: JobRunJson[];
};
