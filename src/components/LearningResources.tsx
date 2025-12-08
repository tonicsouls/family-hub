"use client";

import { useState, useEffect } from 'react';

interface Source {
    id: string;
    topic: string;
    url: string;
    notes: string;
    category: string;
    type?: string;
}

interface SourcesData {
    sources: Source[];
    meta: {
        [key: string]: {
            icon: string;
            color: string;
        };
    };
    totalCount: number;
}

interface FeedbackState {
    [key: string]: 'like' | 'dislike' | null;
}

interface LearningResourcesProps {
    user: 'isaac' | 'nigel';
    title: string;
}

const LearningResources = ({ user, title }: LearningResourcesProps) => {
    const [data, setData] = useState<SourcesData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [feedback, setFeedback] = useState<FeedbackState>({});
    const [viewedItems, setViewedItems] = useState<Set<string>>(new Set());

    // Load feedback from localStorage
    useEffect(() => {
        const savedFeedback = localStorage.getItem(`feedback_${user}`);
        if (savedFeedback) {
            setFeedback(JSON.parse(savedFeedback));
        }
        const savedViewed = localStorage.getItem(`viewed_${user}`);
        if (savedViewed) {
            setViewedItems(new Set(JSON.parse(savedViewed)));
        }
    }, [user]);

    useEffect(() => {
        const fetchSources = async () => {
            try {
                const response = await fetch(`/api/sources?user=${user}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch learning resources');
                }
                const result: SourcesData = await response.json();
                setData(result);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An unknown error occurred');
            } finally {
                setIsLoading(false);
            }
        };

        fetchSources();
    }, [user]);

    const handleFeedback = (sourceId: string, type: 'like' | 'dislike') => {
        const newFeedback = {
            ...feedback,
            [sourceId]: feedback[sourceId] === type ? null : type
        };
        setFeedback(newFeedback);
        localStorage.setItem(`feedback_${user}`, JSON.stringify(newFeedback));
    };

    const handleView = (sourceId: string) => {
        const newViewed = new Set(viewedItems);
        newViewed.add(sourceId);
        setViewedItems(newViewed);
        localStorage.setItem(`viewed_${user}`, JSON.stringify([...newViewed]));
    };

    const isNew = (sourceId: string) => !viewedItems.has(sourceId);

    if (isLoading) {
        return (
            <div className={`p-6 rounded-xl shadow-lg mt-8 ${user === 'isaac' ? 'bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200' : 'bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-cyan-500'}`}>
                <h2 className={`text-2xl font-bold mb-4 ${user === 'nigel' ? 'text-cyan-400' : 'text-blue-800'}`}>{title}</h2>
                <div className="p-4 text-center animate-pulse">Loading learning resources...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={`p-6 rounded-xl shadow-lg mt-8 ${user === 'isaac' ? 'bg-gradient-to-br from-blue-50 to-purple-50' : 'bg-gradient-to-br from-gray-800 to-gray-900'}`}>
                <h2 className={`text-2xl font-bold mb-4 ${user === 'nigel' ? 'text-cyan-400' : 'text-blue-800'}`}>{title}</h2>
                <div className="p-4 text-center text-red-500">⚠️ {error}</div>
            </div>
        );
    }

    if (!data || data.sources.length === 0) {
        return (
            <div className={`p-6 rounded-xl shadow-lg mt-8 ${user === 'isaac' ? 'bg-gradient-to-br from-blue-50 to-purple-50' : 'bg-gradient-to-br from-gray-800 to-gray-900'}`}>
                <h2 className={`text-2xl font-bold mb-4 ${user === 'nigel' ? 'text-cyan-400' : 'text-blue-800'}`}>{title}</h2>
                <div className="p-4 text-center text-gray-500">No resources found.</div>
            </div>
        );
    }

    // Get unique categories
    const categories = [...new Set(data.sources.map(s => s.category))];
    const filteredSources = selectedCategory
        ? data.sources.filter(s => s.category === selectedCategory)
        : data.sources;

    // Stats
    const likedCount = Object.values(feedback).filter(v => v === 'like').length;
    const dislikedCount = Object.values(feedback).filter(v => v === 'dislike').length;
    const newCount = filteredSources.filter(s => isNew(s.id)).length;

    return (
        <div className={`p-6 rounded-xl shadow-lg mt-8 ${user === 'isaac' ? 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-300' : 'bg-gradient-to-br from-gray-800 via-gray-900 to-black border-2 border-cyan-500'}`}>
            {/* Header */}
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <h2 className={`text-2xl font-bold ${user === 'nigel' ? 'text-cyan-400' : 'text-blue-800'}`}>
                    {title}
                </h2>
                <div className={`flex gap-4 text-sm ${user === 'nigel' ? 'text-gray-300' : 'text-gray-600'}`}>
                    <span className="flex items-center gap-1">
                        <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        {newCount} new
                    </span>
                    <span>👍 {likedCount}</span>
                    <span>👎 {dislikedCount}</span>
                    <span>{filteredSources.length} total</span>
                </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
                <button
                    onClick={() => setSelectedCategory(null)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === null
                            ? user === 'nigel' ? 'bg-cyan-500 text-black' : 'bg-blue-500 text-white'
                            : user === 'nigel' ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                        }`}
                >
                    🌐 All
                </button>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1 ${selectedCategory === cat
                                ? 'text-white shadow-lg'
                                : user === 'nigel' ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                            }`}
                        style={{
                            backgroundColor: selectedCategory === cat ? data.meta[cat]?.color : undefined
                        }}
                    >
                        <span>{data.meta[cat]?.icon}</span>
                        <span className="capitalize">{cat}</span>
                    </button>
                ))}
            </div>

            {/* Resources Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSources.slice(0, 12).map((source) => (
                    <div
                        key={source.id}
                        className={`relative p-4 rounded-lg transition-all hover:scale-102 ${user === 'nigel'
                                ? 'bg-gray-700/50 hover:bg-gray-700 border border-gray-600 hover:border-cyan-500'
                                : 'bg-white hover:shadow-lg border border-gray-100 hover:border-blue-300'
                            }`}
                    >
                        {/* NEW Badge */}
                        {isNew(source.id) && (
                            <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-green-500 text-white text-xs font-bold rounded-full animate-bounce">
                                NEW
                            </span>
                        )}

                        <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => handleView(source.id)}
                            className="block"
                        >
                            <div className="flex items-start gap-2">
                                <span className="text-2xl">{data.meta[source.category]?.icon || '📌'}</span>
                                <div className="flex-1 min-w-0">
                                    <h3 className={`font-semibold truncate ${user === 'nigel' ? 'text-white' : 'text-gray-900'}`}>
                                        {source.topic}
                                    </h3>
                                    <p className={`text-xs mt-1 line-clamp-2 ${user === 'nigel' ? 'text-gray-400' : 'text-gray-500'}`}>
                                        {source.notes}
                                    </p>
                                </div>
                            </div>
                        </a>

                        {/* Feedback Buttons */}
                        <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-200/20">
                            <span
                                className="inline-block px-2 py-0.5 rounded-full text-xs font-medium text-white"
                                style={{ backgroundColor: data.meta[source.category]?.color || '#888' }}
                            >
                                {source.category}
                            </span>
                            <div className="flex gap-1">
                                <button
                                    onClick={(e) => { e.preventDefault(); handleFeedback(source.id, 'like'); }}
                                    className={`p-1.5 rounded-full transition-all ${feedback[source.id] === 'like'
                                            ? 'bg-green-500 text-white scale-110'
                                            : user === 'nigel' ? 'bg-gray-600 text-gray-300 hover:bg-green-600' : 'bg-gray-100 text-gray-500 hover:bg-green-100'
                                        }`}
                                    title="I like this!"
                                >
                                    👍
                                </button>
                                <button
                                    onClick={(e) => { e.preventDefault(); handleFeedback(source.id, 'dislike'); }}
                                    className={`p-1.5 rounded-full transition-all ${feedback[source.id] === 'dislike'
                                            ? 'bg-red-500 text-white scale-110'
                                            : user === 'nigel' ? 'bg-gray-600 text-gray-300 hover:bg-red-600' : 'bg-gray-100 text-gray-500 hover:bg-red-100'
                                        }`}
                                    title="Not for me"
                                >
                                    👎
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredSources.length > 12 && (
                <p className={`text-center text-sm mt-4 ${user === 'nigel' ? 'text-gray-400' : 'text-gray-500'}`}>
                    + {filteredSources.length - 12} more resources available
                </p>
            )}

            {/* Train the Engine Hint */}
            <div className={`mt-6 p-4 rounded-lg text-center ${user === 'nigel' ? 'bg-cyan-900/30 border border-cyan-700' : 'bg-blue-50 border border-blue-200'}`}>
                <p className={`text-sm ${user === 'nigel' ? 'text-cyan-300' : 'text-blue-700'}`}>
                    🧠 <strong>Train Your Feed!</strong> Click 👍 or 👎 on resources to help personalize your learning experience.
                </p>
            </div>
        </div>
    );
};

export default LearningResources;
