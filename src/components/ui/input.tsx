import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => (
    <div className="w-full">
      <input
        type={type}
        className={cn(
          'flex h-11 w-full rounded-xl border border-[var(--input)] bg-[var(--card)] px-4 py-2 text-sm text-[var(--foreground)] transition-colors placeholder:text-[var(--muted-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-[var(--destructive)] focus-visible:ring-[var(--destructive)]',
          className,
        )}
        ref={ref}
        aria-invalid={!!error}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-xs text-[var(--destructive)]" role="alert">
          {error}
        </p>
      )}
    </div>
  ),
)
Input.displayName = 'Input'
