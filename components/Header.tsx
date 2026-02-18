'use client';

import { useSession, signOut } from 'next-auth/react';
import Image from 'next/image';

export default function Header() {
    const { data: session } = useSession();

    if (!session) return null;

    return (
        <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    <div className="flex items-center space-x-3">
                        <div className="bg-white p-2 rounded-lg shadow-md">
                            <svg
                                className="w-8 h-8 text-indigo-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                                />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">Smart Bookmarks</h1>
                            <p className="text-sm text-indigo-100">
                                Your personal bookmark manager
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        {session.user?.image && (
                            <Image
                                src={session.user.image}
                                alt={session.user.name || 'User'}
                                width={40}
                                height={40}
                                className="rounded-full border-2 border-white shadow-md"
                            />
                        )}
                        <div className="hidden sm:block">
                            <p className="font-medium">{session.user?.name}</p>
                            <p className="text-sm text-indigo-100">{session.user?.email}</p>
                        </div>
                        <button
                            onClick={() => signOut()}
                            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
