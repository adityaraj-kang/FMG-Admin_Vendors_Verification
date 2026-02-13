import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockVendors as initialMockVendors, type VendorApplication, type DaySchedule } from '../data/mockVendors';
import {
    CaretLeft,
    FloppyDisk,
    Trash,
    CheckCircle,
    Truck,
    Wrench,
    ThermometerHot,
    Lightning,
    Plant,
    Hammer,
    HouseLine,
    Bug,
    Key,
    Trash as TrashIcon,
    Envelope,
    Phone,
    ChatCircleText
} from '@phosphor-icons/react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import Slider from '../components/ui/Slider';
import ServiceCard from '../components/ui/ServiceCard';
import { cn } from '../utils/cn';
import { US_STATES, COUNTRIES } from '../constants/locationData';

// Default schedule for new services
const DEFAULT_SCHEDULE: DaySchedule[] = [
    { day: 'Monday', available: true, start: '09:00', end: '17:00' },
    { day: 'Tuesday', available: true, start: '09:00', end: '17:00' },
    { day: 'Wednesday', available: true, start: '09:00', end: '17:00' },
    { day: 'Thursday', available: true, start: '09:00', end: '17:00' },
    { day: 'Friday', available: true, start: '09:00', end: '17:00' },
    { day: 'Saturday', available: false, start: '09:00', end: '17:00' },
    { day: 'Sunday', available: false, start: '09:00', end: '17:00' },
];

// Service definitions matching onboarding flow
const SERVICES = [
    { id: 'Towing & Roadside Assistance', label: 'Towing & Roadside', icon: Truck },
    { id: 'Plumber', label: 'Plumber', icon: Wrench },
    { id: 'HVAC', label: 'HVAC', icon: ThermometerHot },
    { id: 'Electrician', label: 'Electrician', icon: Lightning },
    { id: 'Lawn care', label: 'Lawn Care', icon: Plant },
    { id: 'Handyman', label: 'Handyman', icon: Hammer },
    { id: 'Roofing Services', label: 'Roofing', icon: HouseLine },
    { id: 'Pest control', label: 'Pest Control', icon: Bug },
    { id: 'Locksmith', label: 'Locksmith', icon: Key },
    { id: 'Junk Removal', label: 'Junk Removal', icon: TrashIcon },
];

// Contact method options
const CONTACT_METHODS = [
    { id: 'email', label: 'Email', icon: Envelope },
    { id: 'phone', label: 'Phone', icon: Phone },
    { id: 'text', label: 'Text', icon: ChatCircleText },
];

// Document Item Component (Extracted to handle refs correctly)
const DocumentItem = ({
    doc,
    fileName,
    onUpload
}: {
    doc: { key: keyof VendorApplication['documents'], label: string, required: boolean },
    fileName: string | null,
    onUpload: (docType: keyof VendorApplication['documents'], fileName: string) => void
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    return (
        <div
            className={cn(
                'flex flex-col md:flex-row md:items-center justify-between p-[var(--space-3)] rounded-[var(--radius-md)] border transition-all gap-[var(--space-2)]',
                fileName ? 'border-[var(--primary-main)] bg-[var(--primary-dim)]' : 'border-[var(--border-subtle)] bg-[var(--bg-input)]'
            )}
        >
            <div className="flex flex-col">
                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[14px] font-bold text-[var(--text-primary)] uppercase font-mono">{doc.label}</span>
                    {doc.required && !fileName && <span className="text-[10px] bg-[var(--status-error)]/10 text-[var(--status-error)] px-1.5 rounded-sm font-bold">REQUIRED</span>}
                </div>
                <div className="flex items-center gap-2 mt-1">
                    {fileName ? (
                        <>
                            <CheckCircle size={16} weight="fill" className="text-[var(--status-success)]" />
                            <span className="text-[12px] text-[var(--text-body)] font-mono truncate max-w-[180px]">{fileName}</span>
                        </>
                    ) : (
                        <span className="text-[12px] text-[var(--text-muted)] font-mono uppercase">No file selected</span>
                    )}
                </div>
            </div>
            <div className="flex items-center gap-2 self-start md:self-center">
                <Button
                    variant="ghost"
                    size="dense"
                    onClick={() => fileInputRef.current?.click()}
                    className={cn(
                        "px-3 py-1.5",
                        !fileName && "bg-[var(--bg-input)] border border-[var(--border-subtle)]"
                    )}
                >
                    {fileName ? 'REPLACE' : 'UPLOAD PDF'}
                </Button>
            </div>
            <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onUpload(doc.key, file.name);
                }}
                className="hidden"
                accept=".pdf"
            />
        </div>
    );
};

export const VendorEdit = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [formData, setFormData] = useState<VendorApplication | null>(null);

    useEffect(() => {
        if (id && (!formData || formData.id !== id)) {
            const vendor = initialMockVendors.find((v) => v.id === id);
            if (vendor) {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setFormData({ ...vendor });
            }
        }
    }, [id, formData]);

    if (!formData) {
        return (
            <div className="p-[var(--space-12)] text-center">
                <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-[0.2em]">Record Not Found</span>
                <button
                    onClick={() => navigate('/')}
                    className="block mx-auto mt-[var(--space-6)] text-[var(--primary-main)] hover:underline font-bold text-xs uppercase tracking-widest"
                >
                    Return to Dashboard
                </button>
            </div>
        );
    }

    const handleChange = (field: keyof VendorApplication, value: string | boolean) => {
        setFormData((prev) => prev ? { ...prev, [field]: value } : prev);
    };

    const handleDocumentUpload = (docType: keyof VendorApplication['documents'], fileName: string) => {
        setFormData((prev) => prev ? {
            ...prev,
            documents: { ...prev.documents, [docType]: fileName }
        } : prev);
    };

    const toggleService = (serviceId: string) => {
        if (!formData) return;
        const isSelected = formData.services.includes(serviceId);
        const newServices = isSelected
            ? formData.services.filter(id => id !== serviceId)
            : [...formData.services, serviceId];

        const newAvailability = { ...formData.availability };
        if (!isSelected && !newAvailability[serviceId]) {
            newAvailability[serviceId] = [...DEFAULT_SCHEDULE];
        }
        if (isSelected) {
            delete newAvailability[serviceId];
        }

        setFormData({ ...formData, services: newServices, availability: newAvailability });
    };

    const handleScheduleChange = (service: string, dayIndex: number, field: keyof DaySchedule, value: string | boolean) => {
        if (formData) {
            const newAvailability = { ...formData.availability };
            newAvailability[service] = newAvailability[service].map((day, i) =>
                i === dayIndex ? { ...day, [field]: value } : day
            );
            setFormData({ ...formData, availability: newAvailability });
        }
    };

    const handleAddPhoto = () => {
        const url = prompt('Enter photo URL:');
        if (url && formData) {
            setFormData({ ...formData, photos: [...formData.photos, url] });
        }
    };

    const handleRemovePhoto = (index: number) => {
        if (formData) {
            setFormData({ ...formData, photos: formData.photos.filter((_, i) => i !== index) });
        }
    };

    const handleSave = () => {
        if (!formData) return;

        // Validation for required documents
        if (!formData.documents.insurance || !formData.documents.tax) {
            alert('Insurance and Tax documents are required.');
            return;
        }

        console.log('Saving vendor data:', formData);
        alert('Changes saved successfully!');
        navigate(`/vendors/${id}`);
    };

    const labelClass = "text-[12px] font-medium uppercase tracking-wider text-[var(--text-muted)] font-mono";
    const sectionHeaderClass = "text-[10px] font-mono font-bold text-[var(--text-muted)] uppercase tracking-[0.2em] border-l-2 border-[var(--primary-main)] pl-3 mb-4";

    return (
        <div className="flex flex-col gap-[var(--space-4)] pb-24">
            {/* Header */}
            <div className="flex items-center justify-between">
                <Button
                    variant="ghost"
                    onClick={() => navigate(-1)}
                    className="group flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all text-xs font-bold uppercase tracking-widest w-fit p-0"
                >
                    <CaretLeft size={16} weight="bold" className="group-hover:-translate-x-1 transition-transform" />
                    Cancel
                </Button>
            </div>

            {/* Title */}
            <div className="flex items-center justify-between">
                <h1 className="text-heading-1 uppercase tracking-tight">Edit Vendor</h1>
                <span className="text-[10px] font-mono text-[var(--primary-main)] bg-[var(--primary-dim)] px-2 py-1 rounded border border-[var(--border-subtle)] uppercase tracking-widest">
                    Ref: {formData.submissionReference}
                </span>
            </div>

            {/* Form Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--space-6)]">
                {/* Business Information */}
                <Card className="p-[var(--space-6)]">
                    <h3 className={sectionHeaderClass}>Business Information</h3>
                    <div className="space-y-4">
                        <Input
                            label="Business Name"
                            value={formData.businessName}
                            onChange={(e) => handleChange('businessName', e.target.value)}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                            />
                            <Input
                                label="Phone"
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => handleChange('phone', e.target.value)}
                            />
                        </div>
                        <Input
                            label="Website"
                            type="url"
                            value={formData.website}
                            onChange={(e) => handleChange('website', e.target.value)}
                            placeholder="https://"
                        />
                    </div>
                </Card>

                {/* Location */}
                <Card className="p-[var(--space-6)]">
                    <h3 className={sectionHeaderClass}>Service Location</h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="City"
                                value={formData.city}
                                onChange={(e) => handleChange('city', e.target.value)}
                            />
                            <Select
                                label="State"
                                options={US_STATES}
                                value={formData.state}
                                onChange={(val) => handleChange('state', val)}
                                placeholder="Select state..."
                                searchable
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Zip Code"
                                value={formData.zipCode}
                                onChange={(e) => handleChange('zipCode', e.target.value)}
                            />
                            <Select
                                label="Country"
                                options={COUNTRIES}
                                value={formData.country}
                                onChange={(val) => handleChange('country', val)}
                                placeholder="Select country..."
                                searchable
                            />
                        </div>

                        <Slider
                            label="Service Radius"
                            value={formData.radius}
                            onChange={(e) => handleChange('radius', e.target.value)}
                            min={0}
                            max={100}
                            unit=" MILES"
                        />
                    </div>
                </Card>

                {/* Services - Icon Toggle Cards */}
                <Card className="p-[var(--space-6)] lg:col-span-2">
                    <h3 className={sectionHeaderClass}>Services Offered</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-[var(--space-2)]">
                        {SERVICES.map(service => {
                            const Icon = <service.icon weight="duotone" size={28} />;
                            const isSelected = formData.services.includes(service.id);
                            return (
                                <ServiceCard
                                    key={service.id}
                                    label={service.label}
                                    icon={Icon}
                                    selected={isSelected}
                                    onClick={() => toggleService(service.id)}
                                />
                            );
                        })}
                    </div>
                </Card>

                {/* Contact Preferences - Icon Toggle Cards */}
                <Card className="p-[var(--space-6)]">
                    <h3 className={sectionHeaderClass}>Contact Preferences</h3>
                    <div className="space-y-4">
                        <div className="flex flex-col gap-[var(--space-2)]">
                            <label className={labelClass}>Preferred Contact Method</label>
                            <div className="grid grid-cols-3 gap-[var(--space-2)]">
                                {CONTACT_METHODS.map(item => {
                                    const Icon = item.icon;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => handleChange('contactMethod', item.id)}
                                            className={cn(
                                                'flex flex-col items-center justify-center gap-1 p-3 border rounded-[var(--radius-sm)] transition-all',
                                                formData.contactMethod === item.id
                                                    ? 'border-[var(--primary-main)] bg-[var(--primary-dim)] text-[var(--primary-main)]'
                                                    : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)]'
                                            )}
                                        >
                                            <Icon size={20} weight="duotone" />
                                            <span className="text-[12px] font-bold uppercase">{item.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <Input
                            label="Max Jobs / Day"
                            type="number"
                            value={formData.maxJobs.toString()}
                            onChange={(e) => handleChange('maxJobs', e.target.value)}
                            min="1"
                        />
                    </div>
                </Card>

                {/* Documents - Enhanced Upload UI */}
                <Card className="p-[var(--space-6)]">
                    <h3 className={sectionHeaderClass}>Documents</h3>
                    <div className="flex flex-col gap-[var(--space-2)]">
                        {([
                            { key: 'insurance' as const, label: 'Insurance Certificate', required: true },
                            { key: 'license' as const, label: 'Business License', required: false },
                            { key: 'tax' as const, label: 'EIN / Tax ID', required: true },
                            { key: 'other' as const, label: 'Other Documents', required: false },
                        ]).map((doc) => (
                            <DocumentItem
                                key={doc.key}
                                doc={doc}
                                fileName={formData.documents[doc.key]}
                                onUpload={handleDocumentUpload}
                            />
                        ))}
                    </div>
                </Card>

                {/* Photos */}
                <Card className="p-[var(--space-6)] lg:col-span-2">
                    <h3 className={sectionHeaderClass}>Business Photos</h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                            {formData.photos.map((url, i) => (
                                <div key={i} className="relative aspect-square bg-[var(--bg-input)] rounded-[var(--radius-sm)] overflow-hidden group">
                                    <img src={url} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                                    <Button
                                        variant="destructive"
                                        size="dense"
                                        onClick={() => handleRemovePhoto(i)}
                                        className="absolute top-2 right-2 p-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <Trash size={12} weight="bold" />
                                    </Button>
                                </div>
                            ))}
                            <Button
                                variant="secondary"
                                onClick={handleAddPhoto}
                                className="aspect-square border-2 border-dashed border-[var(--border-subtle)] rounded-[var(--radius-sm)] text-[var(--text-muted)] hover:border-[var(--primary-main)] hover:text-[var(--primary-main)] bg-transparent hover:bg-[var(--primary-dim)] transition-colors flex flex-col items-center justify-center gap-1 h-auto"
                            >
                                <span className="text-[20px] font-light">+</span>
                                <span className="text-[9px] font-bold uppercase tracking-widest">Add Photo</span>
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Availability Section - Full Width */}
            {Object.keys(formData.availability).length > 0 && (
                <Card className="p-[var(--space-6)]">
                    <h3 className={sectionHeaderClass}>Availability Schedule</h3>
                    <div className="space-y-8">
                        {Object.entries(formData.availability).map(([service, schedule]) => (
                            <div key={service}>
                                <h4 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-widest mb-4">{service}</h4>
                                <div className="grid grid-cols-7 gap-2">
                                    {schedule.map((day, dayIndex) => (
                                        <div key={day.day} className="p-3 bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-[var(--radius-sm)] space-y-2">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase">{day.day.substring(0, 3)}</span>
                                                <input
                                                    type="checkbox"
                                                    checked={day.available}
                                                    onChange={(e) => handleScheduleChange(service, dayIndex, 'available', e.target.checked)}
                                                    className="w-3 h-3 accent-[var(--primary-main)]"
                                                />
                                            </div>
                                            {day.available && (
                                                <div className="space-y-1">
                                                    <input
                                                        type="time"
                                                        value={day.start}
                                                        onChange={(e) => handleScheduleChange(service, dayIndex, 'start', e.target.value)}
                                                        className="w-full text-[10px] bg-transparent border-b border-[var(--border-subtle)] text-[var(--text-primary)] outline-none"
                                                    />
                                                    <input
                                                        type="time"
                                                        value={day.end}
                                                        onChange={(e) => handleScheduleChange(service, dayIndex, 'end', e.target.value)}
                                                        className="w-full text-[10px] bg-transparent border-b border-[var(--border-subtle)] text-[var(--text-primary)] outline-none"
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            {/* Save Button - Sticky Footer */}
            <div className="action-footer h-16 px-8 flex items-center justify-end gap-4">
                <Button
                    variant="ghost"
                    onClick={() => navigate(-1)}
                    className="px-6 py-2.5 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-input)] transition-colors font-bold text-[10px] uppercase tracking-widest h-auto"
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSave}
                    className="px-8 py-2.5 rounded-[var(--radius-sm)] bg-[var(--primary-main)] text-[var(--text-inverse)] hover:bg-[var(--primary-hover)] transition-colors font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 h-auto"
                >
                    <FloppyDisk size={14} weight="bold" />
                    Save Changes
                </Button>
            </div>
        </div>
    );
};
