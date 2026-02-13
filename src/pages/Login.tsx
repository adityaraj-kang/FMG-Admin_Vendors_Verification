import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/layout/AuthLayout';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Warning } from '@phosphor-icons/react';
import { motion, type Variants } from 'framer-motion';
import { cn } from '../utils/cn';

export const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [isShaking, setIsShaking] = useState(false);
    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');

    const triggerShake = () => {
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!credentials.email || !credentials.password) {
            triggerShake();
            return;
        }

        setIsLoading(true);
        try {
            const success = await login(credentials.email, credentials.password);
            if (success) {
                navigate('/');
            } else {
                setError('Invalid credentials. Please try again.');
                triggerShake();
            }
        } catch {
            setError('A system error occurred. Please try again.');
            triggerShake();
        } finally {
            setIsLoading(false);
        }
    };

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { ease: [0.2, 0, 0.38, 0.9] }
        }
    };

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to manage and verify vendors."
        >
            <Card className={cn("flex flex-col gap-[var(--space-4)]", isShaking && "refusal-shake")}>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col gap-[var(--space-4)]"
                >
                    <motion.form
                        variants={itemVariants}
                        onSubmit={handleLogin}
                        className="flex flex-col gap-[var(--space-4)]"
                    >
                        <Input
                            label="EMAIL ADDRESS"
                            type="email"
                            placeholder="user@fmg-global.com"
                            value={credentials.email}
                            onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                            required
                        />

                        <div className="flex flex-col gap-1">
                            <Input
                                label="PASSWORD"
                                type="password"
                                placeholder="••••••••"
                                value={credentials.password}
                                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                required
                            />
                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => alert("Please contact a system administrator to reset your access credentials.")}
                                    className="text-[10px] text-[var(--text-muted)] hover:text-[var(--primary-main)] transition-colors font-mono uppercase tracking-wider"
                                >
                                    Forgot Password?
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="p-3 bg-[var(--status-error)]/10 border border-[var(--status-error)]/20 rounded-[var(--radius-sm)] flex items-center gap-3">
                                <Warning size={18} className="text-[var(--status-error)] flex-shrink-0" />
                                <span className="text-[11px] font-bold text-[var(--status-error)] uppercase tracking-wider">{error}</span>
                            </div>
                        )}

                        <Button
                            type="submit"
                            isLoading={isLoading}
                            className="w-full mt-2"
                        >
                            {isLoading ? 'Signing in...' : 'Sign In'}
                        </Button>

                        <div className="flex items-center justify-center pt-2">
                            <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-widest font-medium opacity-40 text-center">
                                Protected by secure-shield protocol
                            </span>
                        </div>
                    </motion.form>
                </motion.div>
            </Card>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex flex-col items-center gap-4"
            >
                <div className="h-px w-full bg-[var(--border-subtle)]" />
                <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-[0.2em] font-bold text-center">
                    Provisioned by Genie Infrastructure
                </span>
            </motion.div>
        </AuthLayout>
    );
};
