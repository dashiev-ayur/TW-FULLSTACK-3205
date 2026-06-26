import { Outlet } from '@tanstack/react-router'
import { AppHeader } from '@/widgets/app-header'

export function RootLayout() {
  return (
    <div className="mainWrapper">
      <AppHeader />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
