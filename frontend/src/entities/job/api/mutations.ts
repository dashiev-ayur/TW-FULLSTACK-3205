import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { cancelJob, createJob } from './jobs-api'
import { jobKeys } from './query-keys'
import { useActiveJobStore } from '../model/active-job-store'

export function useCreateJobMutation() {
  const queryClient = useQueryClient()
  const setActiveJobId = useActiveJobStore((state) => state.setActiveJobId)

  return useMutation({
    mutationFn: createJob,
    onSuccess: (data) => {
      setActiveJobId(data.id)
      void queryClient.invalidateQueries({ queryKey: jobKeys.list() })
      toast.success('Проверка запущена')
    },
    onError: () => {
      toast.error('Не удалось запустить проверку')
    },
  })
}

export function useCancelJobMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: cancelJob,
    onSuccess: (_, jobId) => {
      // void queryClient.invalidateQueries({ queryKey: jobKeys.list() })
      // void queryClient.invalidateQueries({ queryKey: jobKeys.detail(jobId) })
      void queryClient.invalidateQueries({ queryKey: jobKeys.active(jobId) })
      toast.success('Задание отменено')
    },
    onError: () => {
      toast.error('Не удалось отменить задание')
    },
  })
}
