'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function SignupScreen() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [error, setError] = useState<string | null>(null);

    const [showPassword, setShowPassword] = useState(false);
    const [signupSuccess, setSignupSuccess] = useState(false);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password || !fullName) {
            setError('Please fill in all fields');
            return;
        }

        setIsLoading(true);
        setError(null);
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: fullName,
                    },
                    emailRedirectTo: `${window.location.origin}/auth/callback?next=/onboarding/name`
                }
            });

            if (error) throw error;

            // Show success message instead of keeping the form
            setSignupSuccess(true);
        } catch (error: any) {
            console.error('Signup error:', error);
            setError(error.message || 'Failed to create account');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 bg-black relative overflow-hidden">
            {/* 🔮 Background Ambience */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>
            </div>

            <div className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl animate-fade-in-up">
                {/* Header */}
                <div className="flex flex-col items-center text-center mb-10">
                    <div className="w-20 h-20 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-lg mb-6 -rotate-3">
                        <span className="material-symbols-outlined text-4xl text-white">magic_button</span>
                    </div>
                    <h1 className="text-3xl font-black text-white mb-2">Join Stitch</h1>
                    <p className="text-white/50 text-sm font-medium">Start your personalized journey</p>
                </div>

                {signupSuccess ? (
                    /* Success State */
                    <div className="text-center space-y-6">
                        <div className="w-20 h-20 mx-auto bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-5xl text-green-400">check_circle</span>
                        </div>
                        <div className="space-y-2">
                            <h2 className="text-2xl font-black text-white">Check Your Email!</h2>
                            <p className="text-white/60 text-sm">
                                We've sent a confirmation link to <span className="text-white font-semibold">{email}</span>
                            </p>
                            <p className="text-white/40 text-xs mt-4">
                                Click the link in the email to verify your account and get started.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => router.push('/login')}
                            className="w-full bg-white/5 text-white font-black py-4 rounded-2xl hover:bg-white/10 transition-all border border-white/5 mt-8"
                        >
                            Back to Login
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Error Message */}
                        {error && (
                            <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium flex items-center gap-3 animate-shake">
                                <span className="material-symbols-outlined text-lg">error</span>
                                {error}
                            </div>
                        )}

                        {/* Signup Form */}
                        <form onSubmit={handleSignup} className="space-y-6 mb-8">
                            <div className="space-y-2">
                                <label className="text-xs font-black text-white/40 uppercase tracking-widest ml-4">Full Name</label>
                                <input
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    placeholder="John Doe"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all font-medium"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black text-white/40 uppercase tracking-widest ml-4">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="hello@example.com"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all font-medium"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black text-white/40 uppercase tracking-widest ml-4">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 pr-14 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all font-medium"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                                    >
                                        <span className="material-symbols-outlined">
                                            {showPassword ? 'visibility_off' : 'visibility'}
                                        </span>
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-black text-lg py-4 rounded-2xl hover:opacity-90 active:scale-[0.98] transition-all shadow-xl disabled:opacity-50"
                            >
                                {isLoading ? 'Creating Magic...' : 'Create Account'}
                            </button>
                        </form>

                        {/* Actions */}
                        <div className="space-y-4">
                            <p className="text-center text-xs text-white/30 font-black uppercase tracking-widest mb-4">Already have an account?</p>
                            <button
                                type="button"
                                onClick={() => router.push('/login')}
                                className="w-full bg-white/5 text-white font-black py-4 rounded-2xl hover:bg-white/10 transition-all border border-white/5"
                            >
                                Sign In Instead
                            </button>
                        </div>

                        {/* Footer */}
                        <p className="mt-8 text-center text-xs text-white/30 font-medium">
                            By signing up, you agree to our <span className="text-white/50 underline cursor-pointer">Terms</span> & <span className="text-white/50 underline cursor-pointer">Privacy</span>.
                        </p>
                    </>
                )}
            </div>
        </div>
    );
}
