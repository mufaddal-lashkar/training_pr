"use client";

import { useEffect } from "react";
import { useNotificationStore } from "../stores/notificationStore";
import NotificationItem from "./NotificationItem";
import { Mail } from "lucide-react";
import Loader from "./Loader";
import ErrorModal from "./ErrorModal";

export default function NotificationCenter() {
    const {
        notifications,
        isLoading,
        error,
        fetchNotifications,
        markRead,
        markAllRead,
        dismiss,
        clearError
    } = useNotificationStore();

    useEffect(() => {
        fetchNotifications();
    }, []);

    if (isLoading) return <Loader />;

    const handleOnClose = () => {
        clearError()
    }
    const handleRetry = () => {
        fetchNotifications()
    }
    if (error) return <ErrorModal error={error} onClose={handleOnClose} onRetry={handleRetry} />

    return (
        <div className="max-w-md mx-auto mt-10">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Notifications</h2>

                {notifications.length >= 1 && (
                    <button
                        onClick={markAllRead}
                        className="text-sm text-blue-400 hover:text-blue-700 transition-colors cursor-pointer flex justify-center items-center gap-2"
                    >
                        Mark All Read <Mail size={20} />
                    </button>
                )}
            </div>

            {notifications.length === 0 && (
                <div className="flex flex-col items-center justify-center text-center py-16 px-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm">
                    <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full mb-4">
                        <Mail className="w-6 h-6 text-blue-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100 mb-2">
                        You're all caught up
                    </h3>
                    <p className="text-sm text-zinc-500 max-w-xs">
                        No new notifications right now. When something arrives, it will appear here.
                    </p>
                </div>
            )}

            {notifications.map((notification) => (
                <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onMarkRead={markRead}
                    onDismiss={dismiss}
                />
            ))}
        </div>
    );
}
