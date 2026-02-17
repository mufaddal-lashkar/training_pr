"use client";

import { Notification } from "../stores/notificationStore";
import { Mail, Trash2 } from 'lucide-react';

interface Props {
    notification: Notification;
    onMarkRead: (id: string) => void;
    onDismiss: (id: string) => void;
}

export default function NotificationItem({
    notification,
    onMarkRead,
    onDismiss,
}: Props) {
    return (
        <div className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 mb-3 shadow-sm hover:shadow-md transition-all duration-300 flex justify-between items-start">

            <div className="flex flex-col gap-1">
                <p
                    className={`text-sm leading-relaxed transition-colors duration-200 ${
                        notification.read
                            ? "text-zinc-400"
                            : "text-zinc-800 dark:text-zinc-100 font-semibold"
                    }`}
                >
                    {notification.message}
                </p>

                <small className="text-xs text-zinc-500">
                    {new Date(notification.createdAt).toLocaleTimeString()}
                </small>
            </div>

            <div className="flex items-center gap-3 ml-4">

                {!notification.read && (
                    <button
                        onClick={() => onMarkRead(notification.id)}
                        className="text-xs font-medium text-blue-400 hover:text-blue-700 transition-colors cursor-pointer"
                    >
                        <Mail size={20}/>
                    </button>
                )}

                <button
                    onClick={() => onDismiss(notification.id)}
                    className="text-xs font-medium cursor-pointer text-red-400 hover:text-red-700 transition-colors"
                >
                    <Trash2 size={20} />
                </button>
            </div>
        </div>
    );
}
