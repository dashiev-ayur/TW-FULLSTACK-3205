import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { toJobListItem } from '../lib/job-cache-utils'
import type { JobListItem } from '../model/types'
import { useActiveJobQuery } from './queries'
import { jobKeys } from './query-keys'

export function useActiveJobListSync(activeJobId: string | null) {
  const queryClient = useQueryClient()
  const { data, isFetching } = useActiveJobQuery(activeJobId)

  useEffect(() => {
    if (!activeJobId || !data) return

    queryClient.setQueryData<JobListItem[]>(jobKeys.list(), (old) => {
      if (!old) return old
      return old.map((job) =>
        job.id === activeJobId ? toJobListItem(data) : job,
      )
    })
  }, [activeJobId, data, queryClient])

  return { isSyncing: isFetching }
}
