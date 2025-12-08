"use client";

import { motion } from "framer-motion";

const slideVariants = {
    enter: { x: 50, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 },
};

export default function DadsHQ() {
    return (
        <motion.div
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="space-y-8"
        >
            <div className="text-center mb-8 p-6 bg-slate-100 rounded-2xl border border-slate-200">
                <h2 className="text-3xl font-bold text-slate-800">👔 Dad's HQ</h2>
                <p className="text-slate-600">Culmination of HOMEHUD & Family Hub</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Finance Mockup */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 opacity-80 hover:opacity-100 transition-opacity">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg text-slate-700">💰 Markets & Finance</h3>
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">Pending Data</span>
                    </div>
                    <div className="space-y-3">
                        <div className="h-2 bg-gray-100 rounded overflow-hidden">
                            <div className="h-full bg-slate-300 w-3/4"></div>
                        </div>
                        <div className="h-2 bg-gray-100 rounded overflow-hidden">
                            <div className="h-full bg-slate-300 w-1/2"></div>
                        </div>
                        <p className="text-xs text-slate-400 mt-2">Waiting for HOMEHUD indexing...</p>
                    </div>
                </div>

                {/* Project Manager Mockup */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 opacity-80 hover:opacity-100 transition-opacity">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg text-slate-700">📊 Project Management</h3>
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Sync Required</span>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span className="text-sm font-medium text-gray-600">Family App</span>
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span className="text-sm font-medium text-gray-600">HOMEHUD v1</span>
                            <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                        </div>
                    </div>
                </div>

                {/* Network Admin Mockup */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 opacity-80 hover:opacity-100 transition-opacity">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg text-slate-700">🔐 Network Admin</h3>
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">Offline</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="p-2 bg-slate-50 rounded border border-slate-100">
                            <div className="text-xs text-slate-500">Devices</div>
                            <div className="font-bold text-slate-700 text-xl">--</div>
                        </div>
                        <div className="p-2 bg-slate-50 rounded border border-slate-100">
                            <div className="text-xs text-slate-500">Uptime</div>
                            <div className="font-bold text-slate-700 text-xl">--%</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 p-8 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 text-center">
                <h4 className="text-xl font-semibold text-slate-700 mb-2">Ready to Index Past Work</h4>
                <p className="text-slate-500 mb-4 max-w-2xl mx-auto">
                    I have built the container "Dad's HQ" to receive the spirit of the HOMEHUD.
                    Once you grant access to the folder, I will scan it and populate these cards with the real plans and data structures you built before.
                </p>
                <code className="inline-block bg-white px-4 py-2 rounded border border-slate-200 text-sm font-mono text-slate-600 shadow-sm">
                    Waiting for: ...\Spine_plans\HOMEHUD
                </code>
            </div>

        </motion.div>
    );
}
