import { Link } from '@tanstack/react-router'
import { LogoIcon } from '@/shared/ui/icons'

export function AppHeader() {
  return (
    <header className="mb-8 flex items-center gap-3 border-b border-slate-200 pb-4">
      <Link
        to="/"
        className="flex items-center gap-2 text-slate-900 hover:text-slate-700"
        aria-label="На главную"
      >
        <LogoIcon className="h-7 w-7 shrink-0 text-slate-800" />
        <span className="text-base font-semibold">Сервис асинхронной проверки списка URL</span>
      </Link>
    </header>
  )
}
