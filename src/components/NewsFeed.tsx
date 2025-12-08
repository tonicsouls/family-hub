"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface RSSItem {
    title: string;
    link: string;
    pubDate: string;
    contentSnippet: string;
    guid: string;
}

interface NewsFeedProps {
    source: 'nasa' | 'pokemon' | 'science' | 'tech' | 'history';
    title: string;
    icon: string;
    color: string;
}

export default function NewsFeed({ source, title, icon, color }: NewsFeedProps) {
    const [items, setItems] = useState<RSSItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [expandedId, setExpandedId] = useState<string | null>(null);

    useEffect(() => {
        async function fetchNews() {
            try {
                setLoading(true);
                const res = await fetch(`/api/rss?source=${source}`);
                if (!res.ok) throw new Error('Failed to fetch feed');
                const data = await res.json();
                setItems(data.items || []);
            } catch (err) {
                setError('Could not load news');
            } finally {
                setLoading(false);
            }
        }

        fetchNews();
    }, [source]);

    const toggleExpand = (guid: string) => {
        setExpandedId(expandedId === guid ? null : guid);
    };

    if (loading) return (
        <div className={`p-6 rounded-xl border border-gray-100 bg-white shadow-sm animate-pulse`}>
            <div className="h-6 w-1/3 bg-gray-200 rounded mb-4"></div>
            <div className="space-y-3">
                <div className="h-16 bg-gray-100 rounded"></div>
                <div className="h-16 bg-gray-100 rounded"></div>
            </div>
        </div>
    );

    if (error) return (
        <div className="p-6 rounded-xl border border-red-100 bg-red-50 text-red-600 text-center">
            ⚠️ {error}
        </div>
    );

    return (
        <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
            <div className={`p-4 ${color} text-white flex items-center justify-between`}>
                <div className="flex items-center space-x-2">
                    <span className="text-2xl">{icon}</span>
                    <h3 className="font-bold text-lg">{title}</h3>
                </div>
                <span className="text-xs bg-white/20 px-2 py-1 rounded">LIVE FEED</span>
            </div>

            <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto custom-scrollbar">
                {items.map((item) => (
                    <div key={item.guid} className="p-4 hover:bg-gray-50 transition-colors">
                        <button
                            onClick={() => toggleExpand(item.guid)}
                            className="w-full text-left focus:outline-none"
                        >
                            <h4 className="font-semibold text-gray-800 text-sm mb-1 line-clamp-2">
                                {item.title}
                            </h4>
                            <div className="flex justify-between items-center text-xs text-gray-500">
                                <span>{new Date(item.pubDate).toLocaleDateString()}</span>
                                <span>{expandedId === item.guid ? 'Show Less' : 'Read Summary'}</span>
                            </div>
                        </button>

                        <AnimatePresence>
                            {expandedId === item.guid && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="mt-3 text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-100"
                                >
                                    {item.contentSnippet}
                                    {/* Walled Garden Enforcement: No external links rendered by default */}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d5db; 
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #9ca3af; 
        }
      `}</style>
        </div>
    );
}
