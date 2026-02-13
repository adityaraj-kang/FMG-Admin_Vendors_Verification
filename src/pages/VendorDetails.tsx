import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockVendors as initialMockVendors, type VendorApplication } from '../data/mockVendors';
import { VendorDetailView } from '../components/vendor/VendorDetailView';
import { CaretLeft } from '@phosphor-icons/react';
import Button from '../components/ui/Button';

export const VendorDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [vendors, setVendors] = useState<VendorApplication[]>(initialMockVendors);

    const vendor = useMemo(() => vendors.find((v) => v.id === id), [vendors, id]);

    const handleApprove = (vendorId: string) => {
        setVendors((prev) =>
            prev.map((v) => (v.id === vendorId ? { ...v, status: 'approved' } : v))
        );
        setTimeout(() => navigate('/'), 1000);
    };

    const handleReject = (vendorId: string) => {
        setVendors((prev) =>
            prev.map((v) => (v.id === vendorId ? { ...v, status: 'rejected' } : v))
        );
        setTimeout(() => navigate('/'), 1000);
    };

    const handleClaim = (vendorId: string) => {
        if (!user) return;
        setVendors((prev) =>
            prev.map((v) => (v.id === vendorId ? { ...v, assignedTo: user.name } : v))
        );
    };

    const handleSaveNote = (vendorId: string, note: string) => {
        setVendors((prev) =>
            prev.map((v) => (v.id === vendorId ? { ...v, verificationNotes: note } : v))
        );
    };

    if (!vendor) {
        return (
            <div className="p-[var(--space-12)] text-center">
                <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-[0.2em]">Record Not Found</span>
                <Button
                    variant="ghost"
                    onClick={() => navigate('/')}
                    className="block mx-auto mt-[var(--space-6)] text-[var(--primary-main)] hover:underline font-bold text-xs uppercase tracking-widest"
                >
                    Return to Matrix
                </Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-[var(--space-4)]">
            <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="group flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all text-xs font-bold uppercase tracking-widest w-fit p-0"
            >
                <CaretLeft size={16} weight="bold" className="group-hover:-translate-x-1 transition-transform" />
                Return to Analysis
            </Button>

            <VendorDetailView
                vendor={vendor}
                onApprove={handleApprove}
                onReject={handleReject}
                onClaim={handleClaim}
                onSaveNote={handleSaveNote}
            />
        </div>
    );
};
