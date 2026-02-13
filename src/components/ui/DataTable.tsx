import { type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface DataTableProps {
    headers: (string | ReactNode)[];
    children: ReactNode;
    dense?: boolean;
}

export const DataTable = ({ headers, children, dense = false }: DataTableProps) => {
    return (
        <div className="w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] overflow-hidden shadow-[var(--shadow-sm)] backdrop-blur-sm">
            <div className="max-h-[calc(100vh-280px)] overflow-auto scrollbar-hide">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-[var(--bg-input)] sticky top-0 z-sticky border-b border-[var(--border-subtle)]">
                        <tr>
                            {headers.map((header, index) => (
                                <th
                                    key={index}
                                    className={cn(
                                        "px-4 text-[12px] font-mono text-[var(--text-muted)] uppercase tracking-widest h-11 align-middle",
                                        index === 0 ? "pl-6" : ""
                                    )}
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className={cn("divide-y divide-[var(--border-subtle)]", dense ? "text-[13px]" : "text-[14px]")}>
                        {children}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

interface TableRowProps {
    children: ReactNode;
    className?: string;
    dense?: boolean;
    onClick?: () => void;
}

export const TableRow = ({ children, className, dense = false, onClick }: TableRowProps) => {
    return (
        <tr
            onClick={onClick}
            className={cn(
                "transition-all duration-[100ms] ease-[cubic-bezier(0.2,0,0.38,0.9)] hover:bg-[var(--primary-dim)] cursor-pointer group border-l-2 border-l-transparent hover:border-l-[var(--primary-main)]",
                dense ? "h-[44px]" : "h-14",
                className
            )}
        >
            {children}
        </tr>
    );
};

interface TableCellProps {
    children: ReactNode;
    className?: string;
    first?: boolean;
}

export const TableCell = ({ children, className, first = false }: TableCellProps) => {
    return (
        <td
            className={cn(
                "px-4 whitespace-nowrap align-middle",
                first ? "pl-6 font-semibold text-[var(--text-primary)]" : "text-[var(--text-body)]",
                className
            )}
        >
            {children}
        </td>
    );
};
