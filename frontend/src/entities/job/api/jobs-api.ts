import { apiClient } from '@/shared/api'
import type {
  AddJobRequest,
  AddJobResponse,
  CancelJobResponse,
  JobDetail,
  JobListItem,
} from '../model/types'

export async function createJob(urls: string[]): Promise<AddJobResponse> {
  const body: AddJobRequest = { urls }
  const { data } = await apiClient.post<AddJobResponse>('/api/jobs', body)
  return data
}

export async function fetchJobs(): Promise<JobListItem[]> {
  const { data } = await apiClient.get<JobListItem[]>('/api/jobs')
  return data
}

export async function fetchJobById(jobId: string): Promise<JobDetail> {
  const { data } = await apiClient.get<JobDetail>(`/api/jobs/${jobId}`)
  return data
}

export async function cancelJob(jobId: string): Promise<CancelJobResponse> {
  const { data } = await apiClient.delete<CancelJobResponse>(`/api/jobs/${jobId}`)
  return data
}
