import type { JobItem, JobItemStatus } from '@/entities/job'

const processedStatuses: JobItemStatus[] = ['completed', 'failed', 'cancelled']

const jobItemStatusLabels: Record<JobItemStatus, string> = {
  pending: 'Ожидание',
  in_progress: 'В процессе',
  completed: 'Завершено',
  failed: 'Ошибка',
  cancelled: 'Отменено',
}

export function formatJobProgress(items: JobItem[]): string {
  const total = items.length
  const processed = items.filter((item) => processedStatuses.includes(item.status)).length

  return `${processed} из ${total} обработано`
}

export function formatHttpStatus(code?: number | null): string {
  if (code === null || code === undefined) return '—'
  return String(code)
}

export function formatJobItemError(item: JobItem): string {
  if (item.message) return item.message
  if (item.status === 'failed') return 'Ошибка без описания'
  return '—'
}

export function getJobItemStatusLabel(status: JobItemStatus): string {
  return jobItemStatusLabels[status]
}
