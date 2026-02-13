import { cn } from '../../utils/cn';

interface BadgeProps {
    status: 'pending' | 'approved' | 'rejected' | 'active';
    className?: string;
}

export const Badge = ({ status, className }: BadgeProps) => {
    const styles = {
        pending: 'bg-status-warning text-text-inverse',
        approved: 'bg-status-success text-text-inverse',
        rejected: 'bg-status-error text-white',
        active: 'bg-status-info text-white',
    };

    const labels = {
        pending: 'Pending',
        approved: 'Approved',
        rejected: 'Rejected',
        active: 'Active',
    };

    return (
        <span
            className={cn(
                "inline-flex items-center h-5 px-2 py-0.5 rounded-full text-xs font-mono font-medium uppercase tracking-wide",
                styles[status],
                className
            )}
        >
            {labels[status]}
        </span>
    );
};
