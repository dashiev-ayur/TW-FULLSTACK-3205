import { useNavigate, useParams } from '@tanstack/react-router'
import { ActiveJobDetailTable } from '@/features/active-job-detail'
import { JobsPageLayout } from '@/widgets/jobs-page-layout'

export function JobDetailPage() {
  const { jobId } = useParams({ from: '/jobs/$jobId' })
  const navigate = useNavigate()

  const onSuccessAddJob = (newJobId: string) => {
    navigate({ to: '/jobs/$jobId', params: { jobId: newJobId } })
  }

  return (
    <JobsPageLayout
      breadcrumbItems={[
        { label: 'Главная', to: '/' },
        { label: 'Детальный просмотр задания' },
      ]}
      usageGuideVariant="job-detail"
      onSuccessAddJob={onSuccessAddJob}
    >
      <ActiveJobDetailTable jobId={jobId} />
    </JobsPageLayout>
  )
}
