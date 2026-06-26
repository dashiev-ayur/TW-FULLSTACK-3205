import { useQuery } from '@tanstack/react-query'
import { getJobRefetchInterval } from '../lib/job-cache-utils'
import { fetchJobById, fetchJobs } from './jobs-api'
import { jobKeys } from './query-keys'

type UseJobsQueryOptions = {
  enabled?: boolean
}

export function useJobsQuery(options: UseJobsQueryOptions = {}) {
  const { enabled = true } = options

  return useQuery({
    queryKey: jobKeys.list(),
    queryFn: fetchJobs,
    enabled,
  })
}

type UseActiveJobQueryOptions = {
  enabled?: boolean
}

export function useActiveJobQuery(
  jobId: string | null,
  options: UseActiveJobQueryOptions = {},
) {
  const { enabled = true } = options

  return useQuery({
    queryKey: jobKeys.active(jobId ?? ''),
    queryFn: () => fetchJobById(jobId!),
    refetchInterval: getJobRefetchInterval,
    enabled: enabled && jobId !== null,
  })
}

type UseJobQueryOptions = {
  enabled?: boolean
}

export function useJobQuery(jobId: string | null, options: UseJobQueryOptions = {}) {
  const { enabled = true } = options

  return useQuery({
    queryKey: jobKeys.detail(jobId ?? ''),
    queryFn: () => fetchJobById(jobId!),
    refetchInterval: getJobRefetchInterval,
    enabled: enabled && jobId !== null,
  })
}
