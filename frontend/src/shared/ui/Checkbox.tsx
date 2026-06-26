import type { InputHTMLAttributes } from 'react'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      className={[
        'size-4 shrink-0 cursor-pointer rounded border-slate-300 text-slate-800 accent-slate-800',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  )
}
