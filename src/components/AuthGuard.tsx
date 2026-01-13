'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { useAppContext } from '@/context/AppContext';
import { fetchUserProfile } from '@/lib/user';

const PROTECTED_ROUTES = ['/home', '/speak', '/profile', '/settings', '/avatar-customization', '/language-levels', '/learning-languages'];
const AUTH_ROUTES = ['/login', '/signup', '/auth/callback'];
const ONBOARDING_ROUTES = ['/onboarding'];

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const { state, dispatch } = useAppContext();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const { data: { session } } = await supabase.auth.getSession();

                // Check if we're on an onboarding route
                const isOnboardingRoute = ONBOARDING_ROUTES.some(route => pathname.startsWith(route));
                const isProtectedRoute = PROTECTED_ROUTES.some(route => pathname.startsWith(route));

                if (!session) {
                    // No session - redirect to login for protected routes
                    if (isProtectedRoute || isOnboardingRoute) {
                        router.replace('/login');
                        return;
                    }
                    return;
                }

                // User is logged in
                if (AUTH_ROUTES.includes(pathname)) {
                    // Check if user has completed onboarding and redirect accordingly
                    if (state.user?.onboardingCompleted) {
                        router.replace(state.user.isKidsMode ? '/kids-home' : '/home');
                    } else {
                        router.replace('/home');
                    }
                    return;
                }

                // Redirect to kids-home if user is a kid trying to access adult home
                if (state.user?.isKidsMode && pathname === '/home') {
                    router.replace('/kids-home');
                    return;
                }

                // Redirect to home if adult trying to access kids-home
                if (state.user && !state.user.isKidsMode && pathname === '/kids-home') {
                    router.replace('/home');
                    return;
                }

                // For onboarding routes, don't fetch profile - just let them through
                if (isOnboardingRoute) {
                    return;
                }

                // Only show loader and fetch profile if we don't have user state AND we're on a protected route
                if (!state.user && isProtectedRoute) {
                    setLoading(true);
                    try {
                        const profile = await fetchUserProfile(session.user.id);
                        if (profile) {
                            dispatch({ type: 'SET_USER', payload: profile });

                            // Redirect to onboarding if not completed
                            if (!profile.onboardingCompleted) {
                                router.replace('/onboarding/name');
                                return;
                            }
                        } else {
                            // No profile found, force onboarding
                            router.replace('/onboarding/name');
                            return;
                        }
                    } catch (profileError) {
                        console.warn('Could not fetch user profile, redirecting to onboarding:', profileError);
                        router.replace('/onboarding/name');
                        return;
                    } finally {
                        setLoading(false);
                    }
                } else if (state.user && !state.user.onboardingCompleted && isProtectedRoute) {
                    router.replace('/onboarding/name');
                    return;
                }
            } catch (error) {
                console.error('AuthGuard check error:', error);
                setLoading(false);
            }
        };

        checkAuth();

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (event === 'SIGNED_OUT') {
                dispatch({ type: 'RESET_APP' });
                router.replace('/login');
            } else if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
                if (session) {
                    const profile = await fetchUserProfile(session.user.id);
                    if (profile) {
                        dispatch({ type: 'SET_USER', payload: profile });
                    }
                }
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [pathname, state.user, dispatch, router]);

    // Only show loader when actually fetching user profile
    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#0f0c15] text-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-purple-400 font-bold animate-pulse">Loading...</p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
