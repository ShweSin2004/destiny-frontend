'use client'
import { useState } from 'react';
import { Users, BookOpen, Layers } from 'lucide-react';

export default function AdminPanel() {

    const [activeTab, setActiveTab] = useState<'users' | 'requests' | 'decks'>('users');

    return (
        <>
            <div className="flex gap-2 bg-[#0a0512] border border-blue-950 p-1 rounded-lg">
                <button
                    id="tab-admin-users"
                    onClick={() => setActiveTab('users')}
                    className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors cursor-pointer ${activeTab === 'users' ? 'bg-blue-900/60 text-white' : 'text-blue-400 hover:text-blue-300'
                        }`}
                >
                    <Users className="w-3.5 h-3.5" />
                    Users
                </button>
                <button
                    id="tab-admin-requests"
                    onClick={() => setActiveTab('requests')}
                    className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors cursor-pointer ${activeTab === 'requests' ? 'bg-blue-900/60 text-white' : 'text-blue-400 hover:text-blue-300'
                        }`}
                >
                    <BookOpen className="w-3.5 h-3.5" />
                    Consultations
                </button>
                <button
                    id="tab-admin-decks"
                    onClick={() => setActiveTab('decks')}
                    className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors cursor-pointer ${activeTab === 'decks' ? 'bg-blue-900/60 text-white' : 'text-blue-400 hover:text-blue-300'
                        }`}
                >
                    <Layers className="w-3.5 h-3.5" />
                    Decks & Cards
                </button>
            </div>
        </>
    )
}