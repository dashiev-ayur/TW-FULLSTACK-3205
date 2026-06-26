import type { HTMLAttributes, TableHTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react'

type TableProps = TableHTMLAttributes<HTMLTableElement>

export function Table({ className, ...props }: TableProps) {
  return (
    <table
      className={['w-full border-collapse border border-slate-300', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  )
}

type TableSectionProps = HTMLAttributes<HTMLTableSectionElement>

export function TableHead({ className, ...props }: TableSectionProps) {
  return (
    <thead
      className={['bg-slate-50', className].filter(Boolean).join(' ')}
      {...props}
    />
  )
}

export function TableBody(props: TableSectionProps) {
  return <tbody {...props} />
}

type TableRowProps = HTMLAttributes<HTMLTableRowElement> & {
  isActive?: boolean
}

export function TableRow({ className, isActive, ...props }: TableRowProps) {
  return (
    <tr
      className={[
        'border-b border-slate-300',
        isActive ? 'bg-slate-100' : 'hover:bg-slate-50',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  )
}

type TableHeaderCellProps = ThHTMLAttributes<HTMLTableCellElement>

export function TableHeaderCell({ className, ...props }: TableHeaderCellProps) {
  return (
    <th
      className={[
        'border border-slate-300 px-3 py-2 text-left text-sm font-medium text-slate-700',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  )
}

type TableCellProps = TdHTMLAttributes<HTMLTableCellElement>

export function TableCell({ className, ...props }: TableCellProps) {
  return (
    <td
      className={[
        'border border-slate-300 px-3 py-2 text-sm text-slate-900',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  )
}
