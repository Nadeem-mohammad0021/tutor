'use client';

import { useEffect, useState } from 'react';
import { useAppContext, Notification } from '@/context/AppContext';

export default function NotificationSystem() {
    const { state, dispatch } = useAppContext();
    const [visibleNotifications, setVisibleNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        // Only show the latest few notifications to avoid clutter
        setVisibleNotifications(state.activeNotifications.slice(-3));
    }, [state.activeNotifications]);

    const removeNotification = (id: string) => {
        dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
    };

    return (
        <div className="fixed top-6 right-6 z-[9999] flex flex-col gap-4 w-full max-w-sm pointer-events-none">
            {visibleNotifications.map((notif) => (
                <NotificationItem
                    key={notif.id}
                    notification={notif}
                    onClose={() => removeNotification(notif.id)}
                />
            ))}
        </div>
    );
}

function NotificationItem({ notification, onClose }: { notification: Notification; onClose: () => void }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, notification.duration || 5000);
        return () => clearTimeout(timer);
    }, [notification, onClose]);

    const getIcon = () => {
        switch (notification.type) {
            case 'xp': return 'bolt';
            case 'badge': return 'military_tech';
            case 'level': return 'trending_up';
            default: return 'info';
        }
    };

    const getColors = () => {
        switch (notification.type) {
            case 'xp': return 'from-orange-500 to-yellow-500 shadow-orange-500/20';
            case 'badge': return 'from-purple-600 to-indigo-600 shadow-purple-500/20';
            case 'level': return 'from-emerald-500 to-teal-500 shadow-emerald-500/20';
            default: return 'from-blue-600 to-cyan-600 shadow-blue-500/20';
        }
    };

    return (
        <div className={`pointer-events-auto relative overflow-hidden rounded-2xl bg-[#1a1625] border border-white/10 p-4 shadow-2xl animate-notification-slide-in group`}>
            {/* Progress Bar Background */}
            <div
                className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${getColors()} animate-notification-progress`}
                style={{ animationDuration: `${notification.duration || 5000}ms` }}
            ></div>

            <div className="flex items-center gap-4">
                {/* Icon Area */}
                <div className={`size-12 rounded-xl bg-gradient-to-br ${getColors()} flex items-center justify-center text-white`}>
                    <span className="material-symbols-outlined text-2xl fill-1">
                        {notification.badgeIcon || getIcon()}
                    </span>
                </div>

                {/* Text Area */}
                <div className="flex-1">
                    <h4 className="font-bold text-white text-sm">{notification.title}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{notification.message}</p>
                </div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="size-8 rounded-full flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100"
                >
                    <span className="material-symbols-outlined text-lg">close</span>
                </button>
            </div>

            {notification.xpAmount && (
                <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/5">
                    <span className="text-[10px] font-black text-orange-400">+{notification.xpAmount} XP</span>
                </div>
            )}
        </div>
    );
}
