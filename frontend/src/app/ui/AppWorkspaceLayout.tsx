import { type ReactNode } from 'react'

type AppWorkspaceLayoutProps = {
  mainContent: ReactNode
}

export function AppWorkspaceLayout({ mainContent }: AppWorkspaceLayoutProps) {
  return (
    <div className="mx-auto w-full">
      <div className="grid min-h-[calc(100svh-5rem)] grid-cols-1 gap-0 lg:grid-cols-[260px_minmax(0,1fr)]">
        <main className="row-start-2 min-w-0 bg-white p-4 lg:row-start-auto md:p-5">
          {mainContent}
        </main>
      </div>
    </div>
  )
}
