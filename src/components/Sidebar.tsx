'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppContext } from '@/context/AppContext';

const Sidebar = () => {
    const pathname = usePathname();
    const { state } = useAppContext();
    const user = state.user;

    const navItems = [
        { name: 'Home', icon: 'home', path: '/home' },
        { name: 'Learn', icon: 'map', path: '/language-levels' }, // Mapped to Levels
        { name: 'Speak', icon: 'graphic_eq', path: '/speak' },
        { name: 'Practice', icon: 'school', path: '/learning-languages' },
    ];

    return (
        <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 bg-[#0f0c15]/95 backdrop-blur-xl border-r border-white/5 z-50">
            {/* 🚀 Logo Area */}
            <div className="p-8 pb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                        <span className="material-symbols-outlined text-white text-2xl">auto_awesome</span>
                    </div>
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        Stitch
                    </h1>
                </div>
            </div>

            {/* 🧭 Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`
                flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group
                ${isActive
                                    ? 'bg-white/10 text-white shadow-lg'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }
              `}
                        >
                            <span className={`material-symbols-outlined text-2xl group-hover:scale-110 transition-transform ${isActive ? 'fill-1' : ''}`}>
                                {item.icon}
                            </span>
                            <span className="font-semibold tracking-wide text-sm">{item.name}</span>

                            {isActive && (
                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.8)]"></div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* 👤 Mini Profile */}
            {user && (
                <div className="p-4 m-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <Link href="/profile" className="flex items-center gap-3 flex-1 min-w-0 group cursor-pointer">
                            <div className="size-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 p-[1px] group-hover:shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-shadow">
                                <img src={user.avatar} alt="Profile" className="size-full rounded-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-white truncate group-hover:text-purple-300 transition-colors">{user.name}</p>
                                <p className="text-xs text-gray-400 truncate">{user.levelName}</p>
                            </div>
                        </Link>
                        <Link href="/settings" className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white">
                            <span className="material-symbols-outlined text-lg">settings</span>
                        </Link>
                    </div>
                </div>
            )}
        </aside>
    );
};

export default Sidebar;
