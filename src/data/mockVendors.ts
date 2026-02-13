export type VendorStatus = 'pending' | 'approved' | 'rejected';

export interface DaySchedule {
    day: string;
    available: boolean;
    start: string;
    end: string;
}

export interface VendorApplication {
    id: string;
    businessName: string;
    email: string;
    phone: string;
    website: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    radius: string;
    services: string[];
    // Step 3: Availability (Record of Service ID to Schedule)
    availability: Record<string, DaySchedule[]>;
    // Step 4: Photos (URLs)
    photos: string[];
    // Step 5: Documents
    documents: {
        insurance: string | null;
        license: string | null;
        tax: string | null;
        other: string | null;
    };
    // Step 6: Preferences
    contactMethod: 'email' | 'phone' | 'text';
    maxJobs: string;

    // Metadata
    submissionReference: string;
    date: string;
    status: VendorStatus;
    assignedTo?: string;
    verificationNotes?: string;
}

const DEFAULT_SCHEDULE: DaySchedule[] = [
    { day: 'Monday', available: true, start: '09:00', end: '17:00' },
    { day: 'Tuesday', available: true, start: '09:00', end: '17:00' },
    { day: 'Wednesday', available: true, start: '09:00', end: '17:00' },
    { day: 'Thursday', available: true, start: '09:00', end: '17:00' },
    { day: 'Friday', available: true, start: '09:00', end: '17:00' },
    { day: 'Saturday', available: false, start: '09:00', end: '17:00' },
    { day: 'Sunday', available: false, start: '09:00', end: '17:00' },
];

export const mockVendors: VendorApplication[] = [
    {
        id: '1',
        businessName: 'Gotham Locksmiths',
        email: 'contact@gothamlock.com',
        phone: '(555) 123-4567',
        website: 'https://gothamlock.com',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        zipCode: '10001',
        radius: '25',
        services: ['locksmith', 'handyman'],
        availability: {
            'locksmith': [...DEFAULT_SCHEDULE],
            'handyman': [
                ...DEFAULT_SCHEDULE.map(d => d.day === 'Monday' ? { ...d, start: '08:00', end: '20:00' } : d)
            ]
        },
        photos: [
            'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?auto=format&fit=crop&w=400&q=80'
        ],
        documents: {
            insurance: 'insurance_cert_2024.pdf',
            license: 'locksmith_ny_current.pdf',
            tax: 'tax_id_form.pdf',
            other: null
        },
        contactMethod: 'email',
        maxJobs: '5',
        submissionReference: 'GEN-V-12849',
        date: '2024-03-01',
        status: 'pending',
    },
    {
        id: '2',
        businessName: 'Apex Plumbing Solutions',
        email: 'ops@apexplumbing.com',
        phone: '(555) 987-6543',
        website: 'https://apexplumbing.com',
        city: 'San Francisco',
        state: 'CA',
        country: 'USA',
        zipCode: '94103',
        radius: '15',
        services: ['plumber'],
        availability: {
            'plumber': [...DEFAULT_SCHEDULE]
        },
        photos: [
            'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=400&q=80'
        ],
        documents: {
            insurance: 'general_liability.pdf',
            license: null,
            tax: 'ein_document.pdf',
            other: 'workers_comp.pdf'
        },
        contactMethod: 'text',
        maxJobs: '10',
        submissionReference: 'GEN-V-49201',
        date: '2024-02-28',
        status: 'approved',
        assignedTo: 'Sarah Miller',
    },
    {
        id: '3',
        businessName: 'Green Leaf Landscaping',
        email: 'hello@greenleaf.com',
        phone: '(555) 444-5555',
        website: '',
        city: 'Austin',
        state: 'TX',
        country: 'USA',
        zipCode: '78701',
        radius: '50',
        services: ['lawn', 'handyman'],
        availability: {
            'lawn': [...DEFAULT_SCHEDULE],
            'handyman': [...DEFAULT_SCHEDULE]
        },
        photos: [],
        documents: {
            insurance: 'insurance_lawn.pdf',
            license: 'tx_landscaping_permit.pdf',
            tax: 'ein.pdf',
            other: null
        },
        contactMethod: 'phone',
        maxJobs: '3',
        submissionReference: 'GEN-V-88231',
        date: '2024-03-02',
        status: 'rejected',
    },
    {
        id: '4',
        businessName: 'Swift Electrical Services',
        email: 'info@swiftelectric.com',
        phone: '(555) 222-3333',
        website: 'https://swiftelectric.com',
        city: 'Chicago',
        state: 'IL',
        country: 'USA',
        zipCode: '60601',
        radius: '30',
        services: ['electric'],
        availability: {
            'electric': [...DEFAULT_SCHEDULE]
        },
        photos: [
            'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80'
        ],
        documents: {
            insurance: 'liability_cert.pdf',
            license: 'master_electrician_lic.pdf',
            tax: 'w9_form.pdf',
            other: null
        },
        contactMethod: 'email',
        maxJobs: '8',
        submissionReference: 'GEN-V-99402',
        date: '2024-03-03',
        status: 'pending',
    },
    {
        id: '5',
        businessName: 'Metro Pest Control',
        email: 'support@metropest.com',
        phone: '(555) 777-8888',
        website: 'https://metropest.com',
        city: 'Miami',
        state: 'FL',
        country: 'USA',
        zipCode: '33101',
        radius: '20',
        services: ['pest_control'],
        availability: {
            'pest_control': [...DEFAULT_SCHEDULE]
        },
        photos: [
            'https://images.unsplash.com/photo-1584936684506-c3a7086e8212?auto=format&fit=crop&w=400&q=80'
        ],
        documents: {
            insurance: 'pest_insurance_fl.pdf',
            license: 'pest_operator_lic.pdf',
            tax: 'ein_doc.pdf',
            other: 'hazmat_cert.pdf'
        },
        contactMethod: 'email',
        maxJobs: '12',
        submissionReference: 'GEN-V-33211',
        date: '2024-03-04',
        status: 'approved',
    },
    {
        id: '6',
        businessName: 'Rapid Towing & Recovery',
        email: 'dispatch@rapidtow.com',
        phone: '(555) 999-0000',
        website: 'https://rapidtow.com',
        city: 'Seattle',
        state: 'WA',
        country: 'USA',
        zipCode: '98101',
        radius: '40',
        services: ['towing', 'roadside'],
        availability: {
            'towing': [...DEFAULT_SCHEDULE],
            'roadside': [...DEFAULT_SCHEDULE]
        },
        photos: [
            'https://images.unsplash.com/photo-1583253270457-366a7cb8d578?auto=format&fit=crop&w=400&q=80'
        ],
        documents: {
            insurance: 'comm_auto_policy.pdf',
            license: 'tow_operator_lic.pdf',
            tax: null,
            other: null
        },
        contactMethod: 'phone',
        maxJobs: '24',
        submissionReference: 'GEN-V-77109',
        date: '2024-03-05',
        status: 'pending',
    },
];
