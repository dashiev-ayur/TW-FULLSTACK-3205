import type { JobStatus } from '@/entities/job'

export const jobStatusLabels: Record<JobStatus, string> = {
  created: 'Ожидание',
  processing: 'В процессе',
  completed: 'Завершено',
  cancelled: 'Отменено',
}

export function formatJobStats(completed: number, failed: number, count: number): string {
  return `${completed} + / ${failed} - / ${count}`
}
