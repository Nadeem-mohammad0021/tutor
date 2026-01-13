'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AuthCallback() {
    const router = useRouter();

    useEffect(() => {
        const handleCallback = async () => {
            try {
                // Get the session after OAuth redirect
                const { data: { session }, error } = await supabase.auth.getSession();

                if (error) {
                    console.error('Auth callback error:', error);
                    router.replace('/login');
                    return;
                }

                if (session?.user) {
                    // Fetch user profile to check onboarding and kids mode
                    const { fetchUserProfile } = require('@/lib/user');
                    const profile = await fetchUserProfile(session.user.id);

                    if (!profile || !profile.onboardingCompleted) {
                        // New user or incomplete onboarding
                        router.replace('/onboarding/name');
                    } else if (profile.isKidsMode) {
                        // Kids mode user
                        router.replace('/kids-home');
                    } else {
                        // Regular user with completed onboarding
                        router.replace('/home');
                    }
                } else {
                    router.replace('/login');
                }
            } catch (error) {
                console.error('Unexpected error in auth callback:', error);
                router.replace('/login');
            }
        };

        handleCallback();
    }, [router]);

    // Minimal loading state - just a spinner, no text
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0f0c15]">
            <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );
}
