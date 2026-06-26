export type JobStatus =
  | 'created'
  | 'processing'
  | 'completed'
  | 'cancelled'

export type JobItemStatus =
  | 'pending'
  | 'in_progress'
  | 'completed'
  | 'failed'
  | 'cancelled'

export type AddJobRequest = {
  urls: string[]
}

export type AddJobResponse = {
  id: string
}

export type CancelJobResponse = {
  message: string
}

export type JobItem = {
  url: string
  status: JobItemStatus
  httpStatusCode?: number | null
  message?: string | null
  startedAt?: string | null
  endedAt?: string | null
  duration?: number | null
}

export type JobListSummaryItem = {
  url: string
  status: JobItemStatus
}

export type JobListItem = {
  id: string
  status: JobStatus
  createdAt?: string | null
  count: number
  completed: number
  failed: number
  list: JobListSummaryItem[]
}

export type JobDetail = Omit<JobListItem, 'list'> & {
  list: JobItem[]
}
