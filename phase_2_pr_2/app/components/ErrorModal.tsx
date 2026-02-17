"use client";

import { XCircle, RotateCcw } from "lucide-react";

interface Props {
    error: string;
    onRetry: () => void;
    onClose: () => void;
}

export default function ErrorModal({ error, onRetry, onClose }: Props) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal Card */}
            <div className="relative bg-white dark:bg-zinc-900 w-[90%] max-w-md rounded-2xl shadow-xl p-6 border border-zinc-200 dark:border-zinc-800">

                {/* Icon */}
                <div className="flex justify-center mb-4">
                    <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-full">
                        <XCircle className="w-6 h-6 text-red-500" />
                    </div>
                </div>

                {/* Title */}
                <h2 className="text-lg font-semibold text-center text-zinc-800 dark:text-zinc-100 mb-2">
                    Something went wrong
                </h2>

                {/* Error Message */}
                <p className="text-sm text-center text-zinc-500 mb-6 wrap-break-word">
                    {error}
                </p>

                {/* Actions */}
                <div className="flex gap-3">
                    <button
                        onClick={onRetry}
                        className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-2.5 rounded-xl transition-all duration-200"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Retry
                    </button>

                    <button
                        onClick={onClose}
                        className="flex-1 bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-sm font-medium py-2.5 rounded-xl transition-all duration-200"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
