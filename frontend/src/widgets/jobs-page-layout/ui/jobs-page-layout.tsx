import type { ReactNode } from 'react'
import { AddJobForm } from '@/features/add-job'
import { Breadcrumbs, type BreadcrumbItem } from '@/shared/ui'
import { UsageGuide, type UsageGuideVariant } from '@/widgets/usage-guide'

type JobsPageLayoutProps = {
  breadcrumbItems: BreadcrumbItem[]
  usageGuideVariant: UsageGuideVariant
  children: ReactNode
  onSuccessAddJob?: (jobId: string) => void
}

export function JobsPageLayout({
  breadcrumbItems,
  usageGuideVariant,
  children,
  onSuccessAddJob,
}: JobsPageLayoutProps) {
  return (
    <div className="space-y-6">
      <AddJobForm onSuccess={onSuccessAddJob} />
      <Breadcrumbs items={breadcrumbItems} />
      {children}
      <UsageGuide variant={usageGuideVariant} />
    </div>
  )
}
