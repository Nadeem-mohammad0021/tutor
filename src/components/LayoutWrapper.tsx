'use client';

import { ReactNode } from 'react';
import Navigation from './Navigation';

interface LayoutWrapperProps {
  children: ReactNode;
  currentPage: string;
}

const LayoutWrapper = ({ children, currentPage }: LayoutWrapperProps) => {
  const navItems = [
    { name: 'Home', icon: 'home', path: '/home' },
    { name: 'Speak', icon: 'mic', path: '/speak' },
    { name: 'Profile', icon: 'person', path: '/profile' },
  ];

  // Update the active item based on current page
  const updatedNavItems = navItems.map(item => ({
    ...item,
    active: item.path === currentPage
  }));

  return (
    <div className="relative min-h-screen">
      {children}
      <div className="pb-24"> {/* Space for navigation */}</div>
      <div className="fixed bottom-0 left-0 right-0">
        <Navigation items={updatedNavItems} />
      </div>
    </div>
  );
};

export default LayoutWrapper;
