"use client";

import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Route error:", error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] p-8">
            <div className="bg-red-50 p-6 rounded-lg text-center border border-red-200">
                <h2 className="text-2xl font-bold text-red-800 mb-2">Something went wrong!</h2>
                <p className="text-red-600 mb-6 font-mono text-sm">{error.message}</p>
                <button
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                    onClick={() => reset()}
                >
                    Try again
                </button>
            </div>
        </div>
    );
}
