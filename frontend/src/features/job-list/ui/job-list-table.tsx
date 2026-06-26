import { useNavigate } from '@tanstack/react-router'
import {
  isJobCancellable,
  useActiveJobListSync,
  useActiveJobStore,
  useCancelJobMutation,
  useJobsQuery,
  type JobListItem,
} from '@/entities/job'
import {
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@/shared/ui'
import { CancelIcon } from '@/shared/ui/icons'
import { formatDateTime } from '@/shared/lib'
import { formatJobStats, jobStatusLabels } from '../lib/job-list-utils'

function JobListRow({
  job,
  isActive,
  isCancelling,
  onActivate,
  onCancel,
  onOpenDetail,
}: {
  job: JobListItem
  isActive: boolean
  isCancelling: boolean
  onActivate: (id: string) => void
  onCancel: (id: string) => void
  onOpenDetail: (id: string) => void
}) {
  const canCancel = isJobCancellable(job.status)

  return (
    <TableRow
      isActive={isActive}
      onDoubleClick={() => onOpenDetail(job.id)}
      aria-selected={isActive}
    >
      <TableCell className="w-10 text-center">
        <Checkbox
          checked={isActive}
          onChange={() => onActivate(job.id)}
          onClick={(event) => event.stopPropagation()}
          aria-label={`Сделать задание ${job.id} активным`}
        />
      </TableCell>
      <TableCell className="w-10 text-center">
        <button
          type="button"
          className="text-slate-400 hover:text-red-600 disabled:opacity-30 disabled:hover:text-slate-400"
          disabled={!canCancel || isCancelling}
          onClick={(event) => {
            event.stopPropagation()
            onCancel(job.id)
          }}
          aria-label={`Отменить задание ${job.id}`}
        >
          <CancelIcon className="h-4 w-4" />
        </button>
      </TableCell>
      <TableCell className="font-mono text-xs">{job.id}</TableCell>
      <TableCell>{formatDateTime(job.createdAt)}</TableCell>
      <TableCell>{jobStatusLabels[job.status]}</TableCell>
      <TableCell>{formatJobStats(job.completed, job.failed, job.count)}</TableCell>
    </TableRow>
  )
}

export function JobListTable() {
  const navigate = useNavigate()
  const activeJobId = useActiveJobStore((state) => state.activeJobId)
  const setActiveJobId = useActiveJobStore((state) => state.setActiveJobId)
  const { isSyncing } = useActiveJobListSync(activeJobId)
  const { mutate: cancelJob, isPending: isCancelling, variables: cancellingJobId } =
    useCancelJobMutation()

  const { data, isLoading, isError } = useJobsQuery()

  const jobs = [...(data ?? [])].reverse()

  const handleActivateJob = (id: string) => {
    setActiveJobId(activeJobId === id ? null : id)
  }

  const handleOpenJobDetail = (id: string) => {
    navigate({ to: '/jobs/$jobId', params: { jobId: id } })
  }

  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium text-slate-800">Список заданий</h2>
        {isSyncing && (
          <span className="text-xs text-slate-500">Обновление...</span>
        )}
      </div>

      {isLoading && (
        <p className="text-sm text-slate-500">Загрузка заданий...</p>
      )}

      {isError && (
        <p className="text-sm text-red-600">Не удалось загрузить список заданий</p>
      )}

      {!isLoading && !isError && jobs.length === 0 && (
        <p className="text-sm text-slate-500">Заданий пока нет</p>
      )}

      {!isLoading && !isError && jobs.length > 0 && (
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell className="w-10" />
              <TableHeaderCell className="w-10" />
              <TableHeaderCell>ID</TableHeaderCell>
              <TableHeaderCell>Дата</TableHeaderCell>
              <TableHeaderCell>Статус</TableHeaderCell>
              <TableHeaderCell>Статистика</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {jobs.map((job) => (
              <JobListRow
                key={job.id}
                job={job}
                isActive={activeJobId === job.id}
                isCancelling={isCancelling && cancellingJobId === job.id}
                onActivate={handleActivateJob}
                onCancel={cancelJob}
                onOpenDetail={handleOpenJobDetail}
              />
            ))}
          </TableBody>
        </Table>
      )}
    </section>
  )
}
