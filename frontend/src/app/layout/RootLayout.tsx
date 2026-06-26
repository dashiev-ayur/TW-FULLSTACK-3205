import { Outlet } from '@tanstack/react-router'

export function RootLayout() {
  return (
    <div className="mainWrapper">
      <main>
        <Outlet />
      </main>
    </div>
  )
}
