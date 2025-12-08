"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <aside className="flex h-screen flex-col justify-between bg-[#111418] p-4 sticky top-0 w-64 border-r border-white/10">
            <div className="flex flex-col gap-8">
                <div className="flex items-center gap-3 px-3">
                    <span className="material-symbols-outlined text-primary text-3xl">home</span>
                    <h2 className="text-white text-xl font-bold">HomeHub</h2>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <Link
                            href="/"
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg ${isActive('/') ? 'bg-primary/20 text-primary' : 'text-gray-300 hover:bg-white/10'}`}
                        >
                            <span className="material-symbols-outlined">dashboard</span>
                            <p className="text-sm font-medium leading-normal">Dashboard</p>
                        </Link>
                        <Link
                            href="/chat"
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg ${isActive('/chat') ? 'bg-primary/20 text-primary' : 'text-gray-300 hover:bg-white/10'}`}
                        >
                            <span className="material-symbols-outlined">chat_bubble</span>
                            <p className="text-sm font-medium leading-normal">Chat</p>
                        </Link>
                        <Link
                            href="/games"
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg ${isActive('/games') ? 'bg-primary/20 text-primary' : 'text-gray-300 hover:bg-white/10'}`}
                        >
                            <span className="material-symbols-outlined">stadia_controller</span>
                            <p className="text-sm font-medium leading-normal">Games</p>
                        </Link>
                        <Link
                            href="/always-on"
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg ${isActive('/always-on') ? 'bg-primary/20 text-primary' : 'text-gray-300 hover:bg-white/10'}`}
                        >
                            <span className="material-symbols-outlined">calendar_month</span>
                            <p className="text-sm font-medium leading-normal">Always-On</p>
                        </Link>
                        <Link
                            href="/settings"
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg ${isActive('/settings') ? 'bg-primary/20 text-primary' : 'text-gray-300 hover:bg-white/10'}`}
                        >
                            <span className="material-symbols-outlined">settings</span>
                            <p className="text-sm font-medium leading-normal">Settings</p>
                        </Link>

                        <div className="pt-4 mt-2 border-t border-white/10">
                            <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">My Family</p>
                            <Link
                                href="/isaac"
                                className={`flex items-center gap-3 px-3 py-2 rounded-lg ${isActive('/isaac') ? 'bg-primary/20 text-primary' : 'text-gray-300 hover:bg-white/10'}`}
                            >
                                <span className="material-symbols-outlined">child_care</span>
                                <p className="text-sm font-medium leading-normal">Isaac</p>
                            </Link>
                            <Link
                                href="/nigel"
                                className={`flex items-center gap-3 px-3 py-2 rounded-lg ${isActive('/nigel') ? 'bg-primary/20 text-primary' : 'text-gray-300 hover:bg-white/10'}`}
                            >
                                <span className="material-symbols-outlined">sports_esports</span>
                                <p className="text-sm font-medium leading-normal">Nigel</p>
                            </Link>
                            <Link
                                href="/dad"
                                className={`flex items-center gap-3 px-3 py-2 rounded-lg ${isActive('/dad') ? 'bg-primary/20 text-primary' : 'text-gray-300 hover:bg-white/10'}`}
                            >
                                <span className="material-symbols-outlined">work</span>
                                <p className="text-sm font-medium leading-normal">Dad</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex gap-3 items-center border-t border-white/10 pt-4">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 bg-gray-500">
                        {/* Avatar placeholder */}
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-white text-base font-medium leading-normal">Family Member</h1>
                        <p className="text-[#9dabb9] text-sm font-normal leading-normal">Online</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
