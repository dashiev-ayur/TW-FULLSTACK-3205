import { JobListTable } from '@/features/job-list'
import { JobsPageLayout } from '@/widgets/jobs-page-layout'

export function HomePage() {
  return (
    <JobsPageLayout
      breadcrumbItems={[{ label: 'Главная' }]}
      usageGuideVariant="job-list"
    >
      <JobListTable />
    </JobsPageLayout>
  )
}
