/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react';

export type UserRole = 'admin' | 'super_admin';

interface User {
    email: string;
    role: UserRole;
    name: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const VALID_CREDENTIALS = [
    { email: 'admin@fmg.com', password: 'admin123', role: 'admin' as UserRole, name: 'Admin User' },
    { email: 'superadmin@fmg.com', password: 'super123', role: 'super_admin' as UserRole, name: 'Super Admin User' },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);

    const login = async (email: string, password: string) => {
        // Mock API delay
        await new Promise(resolve => setTimeout(resolve, 800));

        const validUser = VALID_CREDENTIALS.find(u => u.email === email && u.password === password);

        if (validUser) {
            setUser({ email: validUser.email, role: validUser.role, name: validUser.name });
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
