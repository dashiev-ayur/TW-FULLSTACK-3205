import { Link } from '@tanstack/react-router'

export type BreadcrumbItem = {
  label: string
  to?: string
  params?: Record<string, string>
}

type BreadcrumbsProps = {
  items: BreadcrumbItem[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Навигация" className="text-sm text-slate-600">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1">
            {index > 0 && <span className="text-slate-400">/</span>}
            {item.to ? (
              <Link
                to={item.to}
                params={item.params}
                className="hover:text-slate-900 hover:underline"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-slate-900">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
