"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
    children?: ReactNode;
    componentName?: string;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="p-4 m-4 border-2 border-red-500 rounded bg-red-50 text-red-900">
                    <h2 className="text-lg font-bold mb-2">⚠️ Error in {this.props.componentName || "Component"}</h2>
                    <p className="font-mono text-sm bg-white p-2 border border-red-200 rounded overflow-auto">
                        {this.state.error?.message}
                    </p>
                    <button
                        className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                        onClick={() => this.setState({ hasError: false })}
                    >
                        Try Refreshing
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
