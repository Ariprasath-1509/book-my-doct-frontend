import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          'flex h-11 w-full rounded-lg border border-(--color-border) bg-white px-4 text-sm text-(--color-foreground) placeholder:text-(--color-muted) outline-none transition-colors focus:border-(--color-primary) focus:ring-2 focus:ring-(--color-primary-light) disabled:opacity-50',
          className,
        )}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'
