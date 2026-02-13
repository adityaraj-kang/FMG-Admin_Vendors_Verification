import React from 'react'
import { cn } from '../../utils/cn'

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string
    helperText?: string
    error?: boolean
}

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
    ({ className, label, helperText, error, ...props }, ref) => {
        return (
            <div className="flex flex-col gap-[var(--space-1)] w-full">
                {label && (
                    <label className="text-[12px] font-medium uppercase tracking-wider text-[var(--text-muted)] font-mono">
                        {label}
                    </label>
                )}
                <textarea
                    ref={ref}
                    className={cn(
                        'min-h-[120px] p-[var(--space-3)] bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-[var(--radius-sm)]',
                        'text-[var(--text-primary)] font-ui outline-none transition-all resize-none',
                        'focus:border-[var(--primary-main)] focus:ring-1 focus:ring-[var(--primary-main)]',
                        'placeholder:text-[var(--text-muted)] placeholder:opacity-50 placeholder:font-mono placeholder:text-[11px] placeholder:uppercase placeholder:tracking-widest',
                        error && 'border-[var(--status-error)] focus:border-[var(--status-error)] focus:ring-[var(--status-error)]',
                        className
                    )}
                    {...props}
                />
                {helperText && (
                    <span className={cn(
                        'text-[12px] font-mono',
                        error ? 'text-[var(--status-error)]' : 'text-[var(--text-muted)]'
                    )}>
                        {helperText}
                    </span>
                )}
            </div>
        )
    }
)

TextArea.displayName = 'TextArea'

export default TextArea
