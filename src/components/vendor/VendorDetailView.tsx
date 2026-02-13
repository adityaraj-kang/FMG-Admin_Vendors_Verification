import React from 'react';
import { useNavigate } from 'react-router-dom';
import { type VendorApplication } from '../../data/mockVendors';
import { Badge } from '../ui/Badge';
import Card from '../ui/Card';
import Button from '../ui/Button';
import TextArea from '../ui/TextArea';
import {
    Building,
    MapPin,
    Globe,
    Phone,
    Envelope,
    NavigationArrow,
    Check,
    X,
    ClockCounterClockwise,
    Calendar,
    Image,
    FileText,
    Bell,
    FileArrowDown,
    ShieldCheck,
    Truck,
    Wrench,
    ThermometerHot,
    Lightning,
    Plant,
    Hammer,
    HouseLine,
    Bug,
    Key,
    Trash,
    PencilSimple,
    UserCircle,
    HandPointing,
    ChatCircleText
} from '@phosphor-icons/react';
import { cn } from '../../utils/cn';

interface VendorDetailViewProps {
    vendor: VendorApplication;
    onApprove: (id: string) => void;
    onReject: (id: string) => void;
    onClaim: (id: string) => void;
    onSaveNote: (id: string, note: string) => void;
}

const getServiceIcon = (service: string) => {
    const s = service.toLowerCase();
    const props = { size: 14, weight: "duotone" as const, className: "text-[var(--primary-main)]" };

    if (s.includes('tow')) return <Truck {...props} />;
    if (s.includes('plumb')) return <Wrench {...props} />;
    if (s.includes('hvac')) return <ThermometerHot {...props} />;
    if (s.includes('electric')) return <Lightning {...props} />;
    if (s.includes('lawn') || s.includes('landscap')) return <Plant {...props} />;
    if (s.includes('handym')) return <Hammer {...props} />;
    if (s.includes('roof')) return <HouseLine {...props} />;
    if (s.includes('pest')) return <Bug {...props} />;
    if (s.includes('lock')) return <Key {...props} />;
    if (s.includes('junk')) return <Trash {...props} />;

    return <Check size={14} weight="bold" className="text-[var(--primary-main)]" />;
};

export const VendorDetailView = ({ vendor, onApprove, onReject, onClaim, onSaveNote }: VendorDetailViewProps) => {
    const navigate = useNavigate();
    const [noteDraft, setNoteDraft] = React.useState(vendor.verificationNotes || '');
    const [isSaving, setIsSaving] = React.useState(false);
    const [showSuccess, setShowSuccess] = React.useState(false);

    const handleSaveNote = () => {
        setIsSaving(true);
        // Simulate a small delay for industrial feel
        setTimeout(() => {
            onSaveNote(vendor.id, noteDraft);
            setIsSaving(false);
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        }, 500);
    };

    const labelClass = "text-[12px] font-medium uppercase tracking-wider text-[var(--text-muted)] font-mono";
    const sectionHeaderClass = "text-[10px] font-mono font-bold text-[var(--text-muted)] uppercase tracking-[0.2em] border-l-2 border-[var(--primary-main)] pl-3 mb-6 flex items-center gap-2";

    return (
        <div className="flex flex-col min-h-full pb-32 relative gap-[var(--space-8)]">
            {/* Header Info */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-[var(--space-6)]">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-4">
                        <h2 className="text-heading-1 uppercase tracking-tight">{vendor.businessName}</h2>
                        <Badge status={vendor.status} />
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono text-[var(--primary-main)] bg-[var(--primary-dim)] px-2 py-0.5 rounded border border-[var(--border-subtle)] uppercase tracking-widest font-bold">
                            Ref: {vendor.submissionReference}
                        </span>
                        <div className="h-3 w-px bg-[var(--border-subtle)]" />
                        <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-[0.15em] flex items-center gap-1.5 font-bold">
                            <ClockCounterClockwise size={14} weight="bold" />
                            Ingested {vendor.date}
                        </span>
                        <div className="h-3 w-px bg-[var(--border-subtle)]" />
                        {vendor.assignedTo ? (
                            <div className="flex items-center gap-1.5 text-[10px] font-mono text-[var(--primary-main)] uppercase tracking-[0.15em] font-bold">
                                <UserCircle size={14} weight="bold" />
                                Reviewer: {vendor.assignedTo}
                            </div>
                        ) : (
                            <div className="flex items-center gap-1.5 text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-[0.15em] font-bold opacity-40">
                                <UserCircle size={14} weight="regular" />
                                Unassigned Case
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--space-8)] items-start">
                {/* Main Content Area (8 Columns) */}
                <div className="lg:col-span-8 space-y-[var(--space-6)]">

                    {/* Section 1: Business Profile */}
                    <Card className="p-[var(--space-6)]">
                        <h3 className={sectionHeaderClass}>
                            <Building size={16} weight="bold" />
                            Business Basics
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--space-6)]">
                            <div className="space-y-1.5">
                                <label className={labelClass}>Primary Email</label>
                                <div className="flex items-center gap-3 text-[var(--text-primary)] bg-[var(--bg-input)] p-3 rounded-[var(--radius-sm)] border border-[var(--border-subtle)]">
                                    <Envelope size={18} weight="duotone" className="text-[var(--text-muted)]" />
                                    <span className="text-[13px] font-bold font-mono text-[var(--primary-main)]">{vendor.email}</span>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelClass}>Comms Line</label>
                                <div className="flex items-center gap-3 text-[var(--text-primary)] bg-[var(--bg-input)] p-3 rounded-[var(--radius-sm)] border border-[var(--border-subtle)]">
                                    <Phone size={18} weight="duotone" className="text-[var(--text-muted)]" />
                                    <span className="text-[13px] font-bold font-mono">{vendor.phone}</span>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelClass}>Digital Domain</label>
                                <a href={vendor.website} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-[var(--primary-main)] bg-[var(--bg-input)] p-3 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] hover:bg-[var(--primary-dim)]/20 transition-all border-dashed">
                                    <Globe size={18} weight="duotone" />
                                    <span className="text-[13px] font-bold truncate font-mono underline decoration-dotted">{vendor.website || 'No URL Available'}</span>
                                </a>
                            </div>

                            <div className="space-y-1.5">
                                <label className={labelClass}>Service Boundary</label>
                                <div className="flex items-center gap-3 text-[var(--status-success)] bg-[var(--bg-input)] p-3 rounded-[var(--radius-sm)] border border-[var(--border-subtle)]">
                                    <NavigationArrow size={18} weight="fill" />
                                    <span className="text-[13px] font-bold font-mono uppercase tracking-widest">{vendor.radius} Mile Coverage</span>
                                </div>
                            </div>

                            <div className="sm:col-span-2 space-y-1.5">
                                <label className={labelClass}>Geo Location</label>
                                <div className="flex items-start gap-3 text-[var(--text-primary)] bg-[var(--bg-input)] p-4 rounded-[var(--radius-sm)] border border-[var(--border-subtle)]">
                                    <MapPin size={20} weight="duotone" className="text-[var(--text-muted)] mt-0.5" />
                                    <div className="flex flex-col">
                                        <span className="text-[14px] font-bold uppercase tracking-tight font-ui">{vendor.city}, {vendor.state} {vendor.zipCode}</span>
                                        <span className="text-[11px] text-[var(--text-muted)] font-mono uppercase tracking-[0.1em] mt-0.5 font-bold">{vendor.country}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Section 2: Services */}
                    <Card className="p-[var(--space-6)]">
                        <h3 className={sectionHeaderClass}>
                            <ShieldCheck size={16} weight="bold" />
                            Services Offered
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {vendor.services.map((service) => (
                                <div
                                    key={service}
                                    className="flex flex-col items-center justify-center gap-2 p-4 bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-[var(--radius-sm)] hover:border-[var(--primary-main)]/30 transition-colors"
                                >
                                    <div className="p-2 bg-[var(--primary-dim)] rounded-full mb-1">
                                        {getServiceIcon(service)}
                                    </div>
                                    <span className="text-[10px] font-bold text-[var(--text-primary)] uppercase tracking-widest text-center">{service}</span>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Section 3: Availability */}
                    <Card className="p-[var(--space-6)]">
                        <h3 className={sectionHeaderClass}>
                            <Calendar size={16} weight="bold" />
                            Operation Schedule
                        </h3>
                        <div className="space-y-10">
                            {Object.entries(vendor.availability).map(([serviceId, sch]) => (
                                <div key={serviceId} className="space-y-5">
                                    <h4 className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-[0.3em] font-mono border-l border-[var(--border-subtle)] pl-3 opacity-60">
                                        {serviceId.replace('_', ' ')} TIMELINE
                                    </h4>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
                                        {sch.map((h) => (
                                            <div
                                                key={h.day}
                                                className={cn(
                                                    "p-3 rounded-[var(--radius-sm)] border text-center flex flex-col gap-1.5 transition-all",
                                                    h.available
                                                        ? "bg-[var(--bg-input)] border-[var(--border-subtle)]"
                                                        : "bg-[var(--bg-surface)] border-[var(--border-subtle)] opacity-30 grayscale blur-[0.3px]"
                                                )}
                                            >
                                                <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-widest font-mono">{h.day.substring(0, 3)}</span>
                                                {h.available ? (
                                                    <span className="text-[11px] font-mono font-bold text-[var(--text-primary)] tracking-tighter">
                                                        {h.start}-{h.end}
                                                    </span>
                                                ) : (
                                                    <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase opacity-50 font-mono">OFF</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Section 4: Business Photos */}
                    <Card className="p-[var(--space-6)]">
                        <h3 className={sectionHeaderClass}>
                            <Image size={16} weight="bold" />
                            Reference Archive
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {vendor.photos.map((url, i) => (
                                <div key={i} className="relative aspect-square bg-[var(--bg-input)] rounded-[var(--radius-sm)] overflow-hidden group border border-[var(--border-subtle)] cursor-zoom-in">
                                    <img src={url} alt={`Business ${i + 1}`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="text-[9px] text-white font-bold uppercase tracking-widest bg-black/60 px-2 py-1">VIEW DATA</span>
                                    </div>
                                </div>
                            ))}
                            {vendor.photos.length === 0 && (
                                <div className="col-span-full py-12 flex flex-col items-center justify-center text-[var(--text-muted)] bg-[var(--bg-input)] rounded-[var(--radius-sm)] border border-dashed border-[var(--border-subtle)]">
                                    <Image size={32} weight="thin" className="opacity-20" />
                                    <p className="text-[10px] mt-4 uppercase tracking-[0.2em] font-bold">No visual data assets</p>
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* Section: Verification Memo (Comments Placeholder) */}
                    <Card className="p-[var(--space-6)] bg-[var(--bg-surface)] border-[var(--border-strong)]/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                        <h3 className={sectionHeaderClass}>
                            <ChatCircleText size={16} weight="bold" />
                            Verification Memo
                        </h3>
                        <div className="space-y-4">
                            <TextArea
                                label="Internal Review Notes"
                                placeholder="Enter detailed verification findings, background check results, or discrepancy notes here..."
                                className="bg-[var(--bg-default)] border-[var(--border-subtle)] focus:border-[var(--primary-main)]"
                                value={noteDraft}
                                onChange={(e) => setNoteDraft(e.target.value)}
                            />
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">
                                        Only visible to system administrators
                                    </span>
                                    {showSuccess && (
                                        <span className="text-[10px] font-mono text-[var(--status-success)] uppercase tracking-widest font-bold flex items-center gap-1.5 animate-in fade-in slide-in-from-left-2">
                                            <Check weight="bold" />
                                            Memo Committed
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="ghost"
                                        size="dense"
                                        className="text-[10px] font-bold uppercase tracking-widest text-[var(--primary-main)] bg-[var(--primary-dim)] px-3 py-1.5 border border-[var(--primary-main)]/20 rounded-sm hover:bg-[var(--primary-main)] hover:text-white transition-all"
                                    >
                                        Log Analysis
                                    </Button>
                                    <Button
                                        variant="primary"
                                        size="dense"
                                        onClick={handleSaveNote}
                                        disabled={isSaving || noteDraft === vendor.verificationNotes}
                                        className="text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-sm"
                                    >
                                        {isSaving ? 'Saving...' : 'Commit Memo'}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Sidebar Sections (4 Columns) */}
                <div className="lg:col-span-4 space-y-[var(--space-6)]">

                    {/* Section 5: Documents */}
                    <Card className="p-[var(--space-6)]">
                        <h3 className={sectionHeaderClass}>
                            <FileText size={16} weight="bold" />
                            Validation Assets
                        </h3>
                        <div className="space-y-3">
                            {Object.entries(vendor.documents).map(([key, fileName]) => (
                                <div key={key} className="flex items-center justify-between p-3 bg-[var(--bg-input)] rounded-[var(--radius-sm)] border border-[var(--border-subtle)] group hover:border-[var(--primary-main)]/50 transition-all">
                                    <div className="flex items-center gap-3 overflow-hidden">
                                        <div className={cn(
                                            "w-10 h-10 rounded flex items-center justify-center border flex-shrink-0",
                                            fileName ? "bg-[var(--primary-dim)] text-[var(--primary-main)] border-[var(--primary-main)]/20" : "bg-red-500/5 text-red-500 border-red-500/20"
                                        )}>
                                            <FileText size={20} weight={fileName ? "duotone" : "regular"} />
                                        </div>
                                        <div className="flex flex-col overflow-hidden">
                                            <span className="text-[10px] font-bold text-[var(--text-primary)] tracking-widest uppercase font-mono">{key}</span>
                                            <span className="text-[9px] text-[var(--text-muted)] truncate font-mono mt-0.5 uppercase tracking-tighter">{fileName || 'STATUS: MISSING'}</span>
                                        </div>
                                    </div>
                                    {fileName && (
                                        <button className="p-2 text-[var(--text-muted)] hover:text-[var(--primary-main)] transition-colors active:scale-90" title="Extract Data">
                                            <FileArrowDown size={18} weight="bold" />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Section 6: Contact Preferences */}
                    <Card className="p-[var(--space-6)]">
                        <h3 className={sectionHeaderClass}>
                            <Bell size={16} weight="bold" />
                            Interaction Rules
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between px-4 py-4 bg-[var(--bg-input)] rounded border border-[var(--border-subtle)]">
                                <span className={labelClass}>PRIMARY LINK</span>
                                <span className="text-[11px] font-bold text-[var(--primary-main)] uppercase font-mono leading-none tracking-widest bg-[var(--primary-dim)] px-2 py-1 rounded border border-[var(--border-subtle)]">
                                    {vendor.contactMethod}
                                </span>
                            </div>
                            <div className="flex items-center justify-between px-4 py-4 bg-[var(--bg-input)] rounded border border-[var(--border-subtle)]">
                                <span className={labelClass}>BANDWIDTH</span>
                                <span className="text-[12px] font-bold text-[var(--text-primary)] font-mono leading-none uppercase">{vendor.maxJobs} JOBS / DAY</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Sticky Action Footer */}
            <div className="action-footer h-20 px-8 flex items-center justify-between shadow-2xl backdrop-blur-md bg-[var(--bg-surface)]/80">
                <div className="flex flex-col gap-1 border-l-2 border-[var(--primary-main)] pl-4">
                    <span className="text-[11px] font-mono text-[var(--primary-main)] font-bold uppercase tracking-[0.2em]">
                        Authorization Required
                    </span>
                    <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest font-bold opacity-60">System pending manual verification</span>
                </div>

                <div className="flex items-center gap-4">
                    {!vendor.assignedTo && vendor.status === 'pending' && (
                        <Button
                            variant="secondary"
                            onClick={() => onClaim(vendor.id)}
                            className="h-[44px] px-6 flex items-center gap-2 whitespace-nowrap border-[var(--primary-main)] text-[var(--primary-main)] hover:bg-[var(--primary-main)] hover:text-white"
                        >
                            <HandPointing size={16} weight="bold" />
                            Claim Case
                        </Button>
                    )}
                    <Button
                        variant="secondary"
                        onClick={() => navigate(`/vendors/${vendor.id}/edit`)}
                        className="h-[44px] px-6 flex items-center gap-2 whitespace-nowrap"
                    >
                        <PencilSimple size={16} weight="bold" />
                        Edit Request
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={() => onReject(vendor.id)}
                        className="h-[44px] px-6 border border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white flex items-center gap-2 whitespace-nowrap"
                    >
                        <X size={16} weight="bold" />
                        Decline
                    </Button>

                    <Button
                        variant="primary"
                        onClick={() => onApprove(vendor.id)}
                        className="h-[44px] px-10 flex items-center gap-2 shadow-lg shadow-[var(--primary-main)]/20 whitespace-nowrap"
                    >
                        <Check size={18} weight="bold" />
                        Authorize Application
                    </Button>
                </div>
            </div>
        </div>
    );
};
