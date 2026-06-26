import { useActiveJobStore, useJobQuery, type JobItem } from '@/entities/job'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@/shared/ui'
import {
  formatHttpStatus,
  formatJobItemError,
  formatJobProgress,
  getJobItemStatusLabel,
} from '../lib/active-job-detail-utils'

function JobItemRow({ item }: { item: JobItem }) {
  return (
    <TableRow>
      <TableCell className="max-w-xs break-all font-mono text-xs">{item.url}</TableCell>
      <TableCell>{getJobItemStatusLabel(item.status)}</TableCell>
      <TableCell>{formatHttpStatus(item.httpStatusCode)}</TableCell>
      <TableCell className="max-w-xs break-all text-red-700">
        {formatJobItemError(item)}
      </TableCell>
    </TableRow>
  )
}

export function ActiveJobDetailTable({ jobId: jobIdProp }: { jobId?: string }) {
  const activeJobIdFromStore = useActiveJobStore((state) => state.activeJobId)
  const jobId = jobIdProp ?? activeJobIdFromStore
  const title = jobIdProp ? 'Детали задания' : 'Активное задание'
  const { data, isLoading, isError, isFetching } = useJobQuery(jobId)

  if (!jobId) {
    return (
      <section className="space-y-2">
        <h2 className="text-sm font-medium text-slate-800">{title}</h2>
        <p className="text-sm text-slate-500">Выберите задание из списка</p>
      </section>
    )
  }

  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium text-slate-800">{title} [{jobId}]</h2>
        {isFetching && !isLoading && (
          <span className="text-xs text-slate-500">Обновление...</span>
        )}
      </div>

      {isLoading && (
        <p className="text-sm text-slate-500">Загрузка задания...</p>
      )}

      {isError && (
        <p className="text-sm text-red-600">Не удалось загрузить задание</p>
      )}

      {!isLoading && !isError && data && (
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell colSpan={4}>{formatJobProgress(data.list)}</TableHeaderCell>
            </TableRow>
            <TableRow>
              <TableHeaderCell>URL</TableHeaderCell>
              <TableHeaderCell>Статус</TableHeaderCell>
              <TableHeaderCell>HTTP-код</TableHeaderCell>
              <TableHeaderCell>Ошибка</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.list.map((item) => (
              <JobItemRow key={item.url} item={item} />
            ))}
          </TableBody>
        </Table>
      )}
    </section>
  )
}
