"use client";

import Link from "next/link";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html>
            <body>
                <div className="flex flex-col items-center justify-center min-h-screen bg-red-50 p-4">
                    <h2 className="text-3xl font-bold text-red-800 mb-4">Critial Application Error</h2>
                    <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl w-full border border-red-200">
                        <p className="font-mono text-sm text-red-600 mb-4 whitespace-pre-wrap break-words">
                            {error.message}
                        </p>
                        {error.stack && (
                            <details className="mb-4">
                                <summary className="cursor-pointer text-gray-700 font-medium">View Stack Trace</summary>
                                <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-auto max-h-64">
                                    {error.stack}
                                </pre>
                            </details>
                        )}
                        <div className="flex gap-4">
                            <button
                                className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                                onClick={() => reset()}
                            >
                                Try To Recover
                            </button>
                            <Link href="/" className="px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition">
                                Go Home
                            </Link>
                        </div>
                    </div>
                </div>
            </body>
        </html>
    );
}
