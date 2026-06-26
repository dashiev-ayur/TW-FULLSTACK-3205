import { AppWorkspaceLayout } from '@/app'

export function HomePage() {
  return (
    <AppWorkspaceLayout
      mainContent={
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-xl font-semibold text-slate-900">Джобы</h1>
          </div>
        </div>
      }
    />
  )
}
