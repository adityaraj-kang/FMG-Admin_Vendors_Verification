import { useAuth } from '../../context/AuthContext';
import { SignOut, ShieldCheck, User } from '@phosphor-icons/react';
import logo from '../../assets/Full-logo-webisite.png';
import ThemeToggle from '../ui/ThemeToggle';

export const Header = () => {
    const { user, logout } = useAuth();


    return (
        <header className="app-header fixed top-0 left-0 right-0 z-sticky">
            <div className="flex items-center gap-4">
                <img src={logo} alt="GENIE" className="logo-img" />
            </div>

            <div className="flex items-center gap-6">
                {user && (
                    <div className="hidden md:flex items-center gap-3 pr-6 border-r border-[var(--border-subtle)]">
                        <div className="w-9 h-9 rounded-full bg-[var(--primary-dim)] flex items-center justify-center text-[var(--primary-main)] border border-[var(--border-subtle)]">
                            {user.role === 'super_admin' ? <ShieldCheck size={24} weight="regular" /> : <User size={24} weight="regular" />}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-tight">
                                {user.name}
                            </span>
                            <span className="text-[9px] text-[var(--text-muted)] uppercase font-mono tracking-widest leading-none mt-0.5">{user.role.replace('_', ' ')}</span>
                        </div>
                    </div>
                )}

                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    {user && (
                        <button
                            onClick={logout}
                            className="flex items-center justify-center p-2 rounded-full text-[var(--text-muted)] hover:text-[var(--status-error)] hover:bg-[var(--status-error)]/5 transition-colors"
                            title="Terminate Session"
                        >
                            <SignOut size={24} weight="regular" />
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
};
