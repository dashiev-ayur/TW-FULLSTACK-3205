import type { Query } from '@tanstack/react-query'
import type { JobDetail, JobListItem, JobStatus } from '../model/types'

export const JOB_REFETCH_INTERVAL_MS = 3_000

const terminalJobStatuses: JobStatus[] = ['completed', 'cancelled']

export function isJobFinished(job: JobDetail): boolean {
  return terminalJobStatuses.includes(job.status)
}

export function isJobCancellable(status: JobStatus): boolean {
  return !terminalJobStatuses.includes(status)
}

export function getJobRefetchInterval(query: Query<JobDetail, Error>): number | false {
  const job = query.state.data
  if (!job || isJobFinished(job)) return false
  return JOB_REFETCH_INTERVAL_MS
}

export function toJobListItem(job: JobDetail): JobListItem {
  return {
    id: job.id,
    status: job.status,
    createdAt: job.createdAt,
    count: job.count,
    completed: job.completed,
    failed: job.failed,
    list: job.list.map((item) => ({ url: item.url, status: item.status })),
  }
}
