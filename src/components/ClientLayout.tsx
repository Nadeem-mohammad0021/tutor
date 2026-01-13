'use client';

import { usePathname } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import AuthGuard from '@/components/AuthGuard';
import NotificationSystem from '@/components/NotificationSystem';

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    // Define routes where the sidebar should be hidden
    const hideSidebarRoutes = ['/splash', '/login', '/signup', '/onboarding', '/auth/callback'];

    // Check if current path starts with any of the hidden routes
    const showSidebar = !hideSidebarRoutes.some(route => pathname?.startsWith(route));

    return (
        <AuthGuard>
            <NotificationSystem />
            {showSidebar && <Sidebar />}

            {/* 
         Adjust content margin based on sidebar visibility.
         The original layout had 'lg:pl-64'. We apply this conditionally.
      */}
            <div className={`${showSidebar ? 'lg:pl-64' : ''} min-h-screen transition-all duration-300`}>
                {children}
            </div>
        </AuthGuard>
    );
}
