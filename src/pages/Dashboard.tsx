import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockVendors, type VendorApplication } from '../data/mockVendors';
import { DataTable, TableRow, TableCell } from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { Check, X, Eye, UserCircle, HandPointing, ArrowClockwise } from '@phosphor-icons/react';

export const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [vendors, setVendors] = useState<VendorApplication[]>(mockVendors);

    // Filter States
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [cityFilter, setCityFilter] = useState('all');

    // Get unique cities for filter dropdown
    const cities = useMemo(() => {
        const uniqueCities = Array.from(new Set(mockVendors.map(v => v.city))).sort();
        return [
            { value: 'all', label: 'All Cities' },
            ...uniqueCities.map(city => ({ value: city, label: city }))
        ];
    }, []);

    const statusOptions = [
        { value: 'all', label: 'All Status' },
        { value: 'pending', label: 'Pending' },
        { value: 'approved', label: 'Approved' },
        { value: 'rejected', label: 'Rejected' },
    ];


    const filteredVendors = useMemo(() => {
        if (!user) return [];

        return vendors.filter((vendor) => {
            // 1. Role-based filtering
            if (user.role === 'admin' && vendor.status !== 'pending') {
                return false;
            }

            // 2. Search query (Name or Reference)
            if (searchQuery) {
                const query = searchQuery.toLowerCase();
                const matchesName = vendor.businessName.toLowerCase().includes(query);
                const matchesRef = vendor.submissionReference.toLowerCase().includes(query);
                if (!matchesName && !matchesRef) return false;
            }

            // 3. Status filter
            if (statusFilter !== 'all' && vendor.status !== statusFilter) {
                return false;
            }

            // 4. City filter
            if (cityFilter !== 'all' && vendor.city !== cityFilter) {
                return false;
            }

            return true;
        });
    }, [vendors, user, searchQuery, statusFilter, cityFilter]);

    const clearFilters = () => {
        setSearchQuery('');
        setStatusFilter('all');
        setCityFilter('all');
    };

    const handleAction = (id: string, action: 'approve' | 'reject') => {
        setVendors((prev) =>
            prev.map((v) =>
                v.id === id
                    ? { ...v, status: action === 'approve' ? 'approved' : 'rejected' }
                    : v
            )
        );
    };

    const handleClaim = (id: string) => {
        if (!user) return;
        setVendors((prev) =>
            prev.map((v) =>
                v.id === id
                    ? { ...v, assignedTo: user.name }
                    : v
            )
        );
    };

    return (
        <div className="flex flex-col gap-[var(--space-6)]">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-[var(--space-4)]">
                <div>
                    <h1 className="text-heading-1 uppercase tracking-tight">System Dashboard</h1>
                    <p className="text-[14px] text-[var(--text-body)] mt-1 font-ui">
                        Monitoring {filteredVendors.length} active vendor applications.
                    </p>
                </div>
            </div>

            {/* Filters Bar */}
            <Card className="p-4 bg-[var(--bg-surface)] border-[var(--border-subtle)] flex flex-wrap items-end gap-4 shadow-sm">
                <div className="flex-1 min-w-[240px]">
                    <Input
                        label="Search Records"
                        placeholder="Search by vendor name or ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="h-[42px]"
                    />
                </div>
                <div className="w-[180px]">
                    <Select
                        label="Status"
                        options={statusOptions}
                        value={statusFilter}
                        onChange={setStatusFilter}
                        className="h-[42px]"
                    />
                </div>
                <div className="w-[180px]">
                    <Select
                        label="Location"
                        options={cities}
                        value={cityFilter}
                        onChange={setCityFilter}
                        className="h-[42px]"
                        searchable
                    />
                </div>
                {(searchQuery || statusFilter !== 'all' || cityFilter !== 'all') && (
                    <Button
                        variant="ghost"
                        onClick={clearFilters}
                        className="h-[42px] px-4 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--primary-main)]"
                    >
                        <ArrowClockwise size={14} className="mr-2" />
                        Reset
                    </Button>
                )}
            </Card>

            <Card className="p-0 overflow-hidden border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <div className="px-6 py-4 bg-[var(--bg-input)] border-b border-[var(--border-subtle)] flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[var(--primary-main)] animate-pulse" />
                        <h3 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-[0.2em] font-mono">
                            {user?.role === 'admin' ? 'Awaiting Verification' : 'Global Application Database'}
                        </h3>
                    </div>
                    <span className="text-[10px] font-mono text-[var(--text-muted)] bg-[var(--bg-surface)] px-2 py-1 rounded border border-[var(--border-subtle)] uppercase tracking-widest">
                        {filteredVendors.length} Records Loaded
                    </span>
                </div>

                <DataTable
                    headers={['VENDOR IDENTITY', 'REFERENCE', 'SERVICES', 'DEPLOYMENT', 'REVIEWER', 'STATUS', 'ACTIONS']}
                    dense={false}
                >
                    {filteredVendors.length === 0 ? (
                        <tr>
                            <td colSpan={7} className="p-12 text-center">
                                <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-widest opacity-50">
                                    No records matching current access level.
                                </span>
                            </td>
                        </tr>
                    ) : (
                        filteredVendors.map((vendor) => (
                            <TableRow key={vendor.id} dense={false} onClick={() => navigate(`/vendors/${vendor.id}`)} className="cursor-pointer hover:bg-[var(--primary-dim)]/30 transition-colors">
                                <TableCell first>
                                    <div className="flex flex-col py-1">
                                        <span className="text-[var(--text-primary)] font-bold tracking-tight text-[14px] uppercase font-ui">{vendor.businessName}</span>
                                        <span className="text-[11px] text-[var(--text-muted)] font-mono tracking-wide">{vendor.email}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <span className="font-mono text-[11px] text-[var(--primary-main)] bg-[var(--primary-dim)] px-2 py-1 rounded border border-[var(--border-subtle)] font-bold uppercase tracking-wider">
                                        {vendor.submissionReference}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <div className="flex gap-1.5 flex-wrap">
                                        {vendor.services.map(s => (
                                            <span key={s} className="text-[9px] uppercase font-mono px-1.5 py-0.5 bg-[var(--bg-input)] text-[var(--text-body)] rounded border border-[var(--border-subtle)] font-bold tracking-tight">
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col leading-tight">
                                        <span className="text-[var(--text-primary)] text-xs font-bold uppercase font-ui">{vendor.city}</span>
                                        <span className="text-[10px] text-[var(--text-muted)] font-mono uppercase opacity-70">{vendor.state}, {vendor.country}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    {vendor.assignedTo ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-5 h-5 rounded-full bg-[var(--primary-dim)] flex items-center justify-center text-[var(--primary-main)] border border-[var(--primary-main)]/20">
                                                <UserCircle size={14} weight="bold" />
                                            </div>
                                            <span className="text-[10px] font-bold text-[var(--text-primary)] uppercase tracking-tight font-mono truncate max-w-[80px]">
                                                {vendor.assignedTo.split(' ')[0]}
                                            </span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2 opacity-30">
                                            <UserCircle size={14} weight="regular" className="text-[var(--text-muted)]" />
                                            <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-widest">Unassigned</span>
                                        </div>
                                    )}
                                </TableCell>
                                <TableCell>
                                    <Badge status={vendor.status} />
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                                        <Button
                                            variant="ghost"
                                            size="dense"
                                            className="p-2 rounded hover:bg-[var(--primary-dim)] text-[var(--text-muted)] hover:text-[var(--primary-main)] transition-all active:scale-95"
                                            title="View Analysis"
                                            onClick={() => navigate(`/vendors/${vendor.id}`)}
                                        >
                                            <Eye size={18} weight="bold" />
                                        </Button>
                                        {!vendor.assignedTo && vendor.status === 'pending' && (
                                            <Button
                                                variant="ghost"
                                                size="dense"
                                                onClick={() => handleClaim(vendor.id)}
                                                className="p-2 rounded hover:bg-[var(--primary-dim)] text-[var(--primary-main)] transition-all active:scale-95 group"
                                                title="Claim Case"
                                            >
                                                <HandPointing size={18} weight="bold" className="group-hover:translate-y-[-1px] transition-transform" />
                                            </Button>
                                        )}
                                        {vendor.status === 'pending' && (
                                            <>
                                                <Button
                                                    variant="ghost"
                                                    size="dense"
                                                    onClick={() => handleAction(vendor.id, 'approve')}
                                                    className="p-2 rounded hover:bg-green-500/10 text-[var(--text-muted)] hover:text-green-500 transition-all active:scale-95"
                                                    title="Authorize"
                                                >
                                                    <Check size={18} weight="bold" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="dense"
                                                    onClick={() => handleAction(vendor.id, 'reject')}
                                                    className="p-2 rounded hover:bg-red-500/10 text-[var(--text-muted)] hover:text-red-500 transition-all active:scale-95"
                                                    title="Decline"
                                                >
                                                    <X size={18} weight="bold" />
                                                </Button>
                                            </>
                                        )}
                                    </div>
                                </TableCell>
                            </TableRow>
                        )))}
                </DataTable>
            </Card>

            <footer className="flex justify-between items-center px-2 mt-auto">
                <div className="flex items-center gap-4 text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-[0.2em] opacity-60">
                    <span className="flex items-center gap-1.5 uppercase font-bold text-[var(--primary-main)]">
                        <div className="w-1 h-1 rounded-full bg-[var(--primary-main)]" />
                        Active Session: {user?.name}
                    </span>
                    <span>System Time: {new Date().toLocaleTimeString()}</span>
                </div>
                <div className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-[0.2em] opacity-40 font-bold">
                    &copy; 2024 FMG Internal Operations
                </div>
            </footer>
        </div>
    );
};
