import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { UserPlus, Mail, Lock, User } from 'lucide-react';
import { authApi } from '@/api/endpoints';
import { RegisterRequest } from '@/types';
import '../styles/auth.css';

export default function Register() {
    const navigate = useNavigate();
    const [error, setError] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<RegisterRequest>();

    const password = watch('password');

    const getPasswordStrength = (pwd: string): string => {
        if (!pwd) return '';
        if (pwd.length < 8) return 'weak';
        if (/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=]).*$/.test(pwd))
            return 'strong';
        return 'medium';
    };

    const onSubmit = async (data: RegisterRequest) => {
        try {
            setError('');
            setIsLoading(true);
            await authApi.register(data);
            setSuccess(true);
            setTimeout(() => navigate('/login'), 2000);
        } catch (err: any) {
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (success) {
        return (
            <div className="auth-container">
                <div className="auth-card card-glass animate-fade-in">
                    <div className="success-message">
                        <div className="success-icon">✓</div>
                        <h2>Registration Successful!</h2>
                        <p>Redirecting to login...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="auth-container">
            <div className="auth-card card-glass animate-fade-in">
                <div className="auth-header">
                    <div className="auth-icon">
                        <UserPlus size={32} />
                    </div>
                    <h1>Create Account</h1>
                    <p className="text-secondary">Join our school management system</p>
                </div>

                {error && (
                    <div className="alert alert-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="firstName" className="form-label">
                                <User size={16} /> First Name
                            </label>
                            <input
                                id="firstName"
                                type="text"
                                className="form-input"
                                placeholder="John"
                                {...register('firstName', {
                                    required: 'First name is required',
                                    maxLength: {
                                        value: 100,
                                        message: 'First name is too long',
                                    },
                                })}
                            />
                            {errors.firstName && (
                                <span className="form-error">{errors.firstName.message}</span>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="lastName" className="form-label">
                                <User size={16} /> Last Name
                            </label>
                            <input
                                id="lastName"
                                type="text"
                                className="form-input"
                                placeholder="Doe"
                                {...register('lastName', {
                                    required: 'Last name is required',
                                    maxLength: {
                                        value: 100,
                                        message: 'Last name is too long',
                                    },
                                })}
                            />
                            {errors.lastName && (
                                <span className="form-error">{errors.lastName.message}</span>
                            )}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="email" className="form-label">
                            <Mail size={16} /> Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            className="form-input"
                            placeholder="your@email.com"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: 'Invalid email address',
                                },
                            })}
                        />
                        {errors.email && (
                            <span className="form-error">{errors.email.message}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="password" className="form-label">
                            <Lock size={16} /> Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            className="form-input"
                            placeholder="••••••••"
                            {...register('password', {
                                required: 'Password is required',
                                minLength: {
                                    value: 8,
                                    message: 'Password must be at least 8 characters',
                                },
                                pattern: {
                                    value: /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=]).*$/,
                                    message: 'Password must contain uppercase, lowercase, number, and special character',
                                },
                            })}
                        />
                        {password && (
                            <div className={`password-strength strength-${getPasswordStrength(password)}`}>
                                Password strength: {getPasswordStrength(password)}
                            </div>
                        )}
                        {errors.password && (
                            <span className="form-error">{errors.password.message}</span>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg w-full"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <span className="spinner"></span>
                                Creating account...
                            </>
                        ) : (
                            'Create Account'
                        )}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Already have an account?{' '}
                        <Link to="/login" className="auth-link">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
