'use client'
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  BookOpen, 
  Layers, 
  Plus, 
  Check, 
  Send, 
  ShieldAlert, 
  RefreshCw, 
  Edit3, 
  Sparkles, 
  FileText 
} from 'lucide-react';
import { 
  CommonResponse, 
  User, 
  ReadingRequest, 
  Deck, 
  Card 
} from '@/api';

export default function AdminPanel() {
    
  const [activeTab, setActiveTab] = useState<'users' | 'requests' | 'decks'>('users');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 1. User Management State
  const [usersList, setUsersList] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editRole, setEditRole] = useState<'USER' | 'ADMIN'>('USER');

  // 2. Reading Requests State
  const [allRequests, setAllRequests] = useState<ReadingRequest[]>([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [replyingReq, setReplyingReq] = useState<ReadingRequest | null>(null);
  const [replyText, setReplyText] = useState('');

  // 3. Decks & Cards State
  const [decksList, setDecksList] = useState<Deck[]>([
    { id: 1, name: "Classic Rider-Waite", description: "Standard mystical tarot card deck." }
  ]);
  const [selectedDeckId, setSelectedDeckId] = useState<number>(1);
  const [deckCards, setDeckCards] = useState<Card[]>([]);
  const [loadingDeck, setLoadingDeck] = useState(false);

  // New Deck Form State
  const [newDeckName, setNewDeckName] = useState('');
  const [newDeckDesc, setNewDeckDesc] = useState('');

  // New Card Form State
  const [newCardName, setNewCardName] = useState('');
  const [newCardType, setNewCardType] = useState<'MAJOR' | 'MINOR'>('MAJOR');
  const [newCardDesc, setNewCardDesc] = useState('');
  const [newCardUpright, setNewCardUpright] = useState('');
  const [newCardReversed, setNewCardReversed] = useState('');

  // --- Fetch Handlers ---

  const fetchUsers = async () => {
    setLoadingUsers(true);
    setError('');
    try {
      const response = await fetch('/admin/allusers', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result: CommonResponse = await response.json();
      if (!response.ok || !result.success) {
        setError(result.message || 'Failed to load users.');
      } else {
        setUsersList(result.data);
      }
    } catch (err) {
      setError('Connection to server failed.');
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchAllRequests = async () => {
    setLoadingRequests(true);
    setError('');
    try {
      const response = await fetch('/admin/readingrequests', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result: CommonResponse = await response.json();
      if (!response.ok || !result.success) {
        setError(result.message || 'Failed to load reading requests.');
      } else {
        setAllRequests(result.data);
      }
    } catch (err) {
      setError('Connection to server failed.');
    } finally {
      setLoadingRequests(false);
    }
  };

  const fetchDeckAndCards = async () => {
    setLoadingDeck(true);
    setError('');
    try {
      const response = await fetch(`/decks/mydeck?deckId=${selectedDeckId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result: CommonResponse = await response.json();
      if (!response.ok || !result.success) {
        setError(result.message || 'Failed to load deck.');
      } else {
        setDeckCards(result.data.cards || []);
      }
    } catch (err) {
      setError('Connection to server failed.');
    } finally {
      setLoadingDeck(false);
    }
  };

  // Trigger loads based on active tab
  useEffect(() => {
    if (activeTab === 'users') fetchUsers();
    if (activeTab === 'requests') fetchAllRequests();
    if (activeTab === 'decks') fetchDeckAndCards();
  }, [activeTab, selectedDeckId]);

  // --- Submission Actions ---

  // Update User Details (PUT /admin/:id)
  const handleUpdateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    setError('');
    setSuccess('');

    try {
      const response = await fetch(`/admin/${editingUser.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: editName,
          email: editEmail,
          role: editRole
        })
      });

      const result: CommonResponse = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message || 'Failed to update user.');
      } else {
        setSuccess('User updated successfully.');
        setEditingUser(null);
        fetchUsers();
      }
    } catch (err) {
      setError('Server connection failed.');
    }
  };

  // Reply to Reading Request (POST /admin/readingrequests/:id)
  const handleReplyRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyingReq) return;

    setError('');
    setSuccess('');

    try {
      const response = await fetch(`/admin/readingrequests/${replyingReq.id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ replyText })
      });

      const result: CommonResponse = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message || 'Failed to reply to reading request.');
      } else {
        setSuccess('Reply successfully sent to user.');
        setReplyingReq(null);
        setReplyText('');
        fetchAllRequests();
      }
    } catch (err) {
      setError('Server connection failed.');
    }
  };

  // Add Deck (POST /decks/new_deck)
  const handleAddDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeckName) return;

    setError('');
    setSuccess('');

    try {
      const response = await fetch('/decks/new_deck', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name: newDeckName, description: newDeckDesc })
      });

      const result: CommonResponse = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message || 'Failed to create deck.');
      } else {
        setSuccess('Deck created successfully.');
        setDecksList(prev => [...prev, result.data]);
        setSelectedDeckId(result.data.id);
        setNewDeckName('');
        setNewDeckDesc('');
      }
    } catch (err) {
      setError('Server connection failed.');
    }
  };

  const token = localStorage.getItem('access-token')

  // Add Card (POST /decks/new_card)
  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardName) return;

    setError('');
    setSuccess('');

    try {
      const response = await fetch('/decks/new_card', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          deckId: selectedDeckId,
          name: newCardName,
          type: newCardType,
          description: newCardDesc,
          meaningUpright: newCardUpright,
          meaningReversed: newCardReversed
        })
      });

      const result: CommonResponse = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message || 'Failed to add card.');
      } else {
        setSuccess('Card added successfully.');
        setNewCardName('');
        setNewCardDesc('');
        setNewCardUpright('');
        setNewCardReversed('');
        fetchDeckAndCards();
      }
    } catch (err) {
      setError('Server connection failed.');
    }
  };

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


            {activeTab === 'users' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* List Table (Col 1-8) */}
                    <div className="lg:col-span-8 bg-[#0a0512] border border-blue-950 rounded-xl p-5 overflow-hidden">
                        <div className="flex items-center justify-between pb-3 border-b border-blue-950/60 mb-4">
                            <span className="text-xs font-bold text-blue-400">REGISTERED SEEKERS</span>
                            <button onClick={fetchUsers} disabled={loadingUsers} className="text-blue-500 hover:text-blue-400">
                                <RefreshCw className={`w-4 h-4 ${loadingUsers ? 'animate-spin' : ''}`} />
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs border-collapse">
                                <thead>
                                    <tr className="border-b border-blue-950 text-blue-400 font-bold tracking-wider text-[10px]">
                                        <th className="py-2.5 px-3">ID</th>
                                        <th className="py-2.5 px-3">NAME</th>
                                        <th className="py-2.5 px-3">EMAIL</th>
                                        <th className="py-2.5 px-3">ROLE</th>
                                        <th className="py-2.5 px-3">PASSWORD</th>
                                        <th className="py-2.5 px-3 text-right">ACTION</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-blue-950/40 text-blue-200">
                                    {usersList.map((usr) => (
                                        <tr key={usr.id} className="hover:bg-blue-950/15 transition-colors">
                                            <td className="py-3 px-3 font-mono">{usr.id}</td>
                                            <td className="py-3 px-3 font-semibold">{usr.name}</td>
                                            <td className="py-3 px-3 text-blue-300">{usr.email}</td>
                                            <td className="py-3 px-3">
                                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-widest ${usr.role === 'ADMIN' ? 'bg-blue-900 border border-blue-600 text-blue-100' : 'bg-zinc-950 border border-zinc-800 text-blue-400'
                                                    }`}>
                                                    {usr.role}
                                                </span>
                                            </td>
                                            <td className="py-3 px-3">
                                                <span className="text-[10px] font-mono text-blue-500/80">
                                                    {usr.passwordSet ? '✓ Set' : '✗ Needs Setup'}
                                                </span>
                                            </td>
                                            <td className="py-3 px-3 text-right">
                                                <button
                                                    id={`btn-edit-usr-${usr.id}`}
                                                    onClick={() => {
                                                        setEditingUser(usr);
                                                        setEditName(usr.name);
                                                        setEditEmail(usr.email);
                                                        setEditRole(usr.role);
                                                    }}
                                                    className="bg-blue-950/40 border border-blue-900/60 text-blue-300 hover:text-white hover:border-blue-600 px-2.5 py-1 rounded text-[10px] transition-all flex items-center gap-1 ml-auto cursor-pointer"
                                                >
                                                    <Edit3 className="w-3 h-3" /> Edit
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Edit Panel Modal (Col 9-12) */}
                    <div className="lg:col-span-4">
                        <AnimatePresence mode="wait">
                            {editingUser ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="bg-[#0a0512] border border-blue-500/30 rounded-xl p-5 space-y-4 blue-glow"
                                >
                                    <div className="flex items-center justify-between pb-2 border-b border-blue-950">
                                        <span className="text-xs font-bold text-blue-300">EDIT USER N° {editingUser.id}</span>
                                        <button onClick={() => setEditingUser(null)} className="text-blue-500 hover:text-blue-300 text-xs font-bold">✕</button>
                                    </div>

                                    <form onSubmit={handleUpdateUser} className="space-y-4">
                                        <div>
                                            <label className="block text-[10px] font-bold tracking-widest text-blue-400 mb-1">DISPLAY NAME</label>
                                            <input
                                                id="edit-user-name"
                                                type="text"
                                                required
                                                value={editName}
                                                onChange={(e) => setEditName(e.target.value)}
                                                className="w-full bg-[#030008] border border-blue-950 rounded py-2 px-3 text-xs text-blue-100 focus:outline-none focus:border-blue-600"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-[10px] font-bold tracking-widest text-blue-400 mb-1">EMAIL ADDRESS</label>
                                            <input
                                                id="edit-user-email"
                                                type="email"
                                                required
                                                value={editEmail}
                                                onChange={(e) => setEditEmail(e.target.value)}
                                                className="w-full bg-[#030008] border border-blue-950 rounded py-2 px-3 text-xs text-blue-100 focus:outline-none focus:border-blue-600"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-[10px] font-bold tracking-widest text-blue-400 mb-2">SANCTUARY ROLE</label>
                                            <div className="flex gap-2">
                                                <button
                                                    id="btn-role-user"
                                                    type="button"
                                                    onClick={() => setEditRole('USER')}
                                                    className={`flex-1 py-1.5 rounded border text-[10px] font-bold tracking-widest transition-all ${editRole === 'USER' ? 'bg-zinc-900 border-blue-500 text-blue-300' : 'bg-black border-blue-950 text-blue-500/40'
                                                        }`}
                                                >
                                                    USER
                                                </button>
                                                <button
                                                    id="btn-role-admin"
                                                    type="button"
                                                    onClick={() => setEditRole('ADMIN')}
                                                    className={`flex-1 py-1.5 rounded border text-[10px] font-bold tracking-widest transition-all ${editRole === 'ADMIN' ? 'bg-blue-950/60 border-blue-500 text-blue-300' : 'bg-black border-blue-950 text-blue-500/40'
                                                        }`}
                                                >
                                                    ADMIN
                                                </button>
                                            </div>
                                        </div>

                                        <button
                                            id="btn-update-user-submit"
                                            type="submit"
                                            className="w-full bg-gradient-to-r from-blue-800 to-blue-600 hover:from-blue-700 hover:to-blue-500 text-white font-semibold text-xs py-2 rounded transition-all cursor-pointer"
                                        >
                                            Apply Alterations
                                        </button>
                                    </form>
                                </motion.div>
                            ) : (
                                <div className="bg-[#0a0512] border border-blue-950 rounded-xl p-5 text-center text-xs text-blue-500/60 py-12">
                                    Select a registered seeker from the ledger to adjust roles or info.
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            )}

            {/* TAB CONTENT: REQUESTS */}
            {activeTab === 'requests' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Requests Ledger (Col 1-8) */}
                    <div className="lg:col-span-8 bg-[#0a0512] border border-blue-950 rounded-xl p-5">
                        <div className="flex items-center justify-between pb-3 border-b border-blue-950/60 mb-4">
                            <span className="text-xs font-bold text-blue-400">PENDING & HISTORIC REQUESTS</span>
                            <button onClick={fetchAllRequests} disabled={loadingRequests} className="text-blue-500 hover:text-blue-400">
                                <RefreshCw className={`w-4 h-4 ${loadingRequests ? 'animate-spin' : ''}`} />
                            </button>
                        </div>

                        {allRequests.length === 0 ? (
                            <div className="py-12 text-center text-xs text-blue-500/50">
                                No formal consultations submitted.
                            </div>
                        ) : (
                            <div className="space-y-3.5 max-h-[500px] overflow-y-auto pr-1">
                                {allRequests.map((req) => (
                                    <div
                                        key={req.id}
                                        className={`border rounded-lg p-4 bg-[#030008] transition-all ${replyingReq?.id === req.id ? 'border-blue-600 bg-blue-950/10' : 'border-blue-950'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between gap-2 text-[10px]">
                                            <div>
                                                <span className="text-blue-500 font-bold">REQ N° {req.id}</span>
                                                <span className="text-blue-400/60 ml-2">by {req.userName} ({req.userEmail})</span>
                                            </div>
                                            <span className={`px-2 py-0.5 rounded font-bold tracking-widest ${req.status === 'REPLIED' ? 'bg-emerald-950 border border-emerald-900 text-emerald-300' : 'bg-amber-950 border border-amber-900 text-amber-300'
                                                }`}>
                                                {req.status}
                                            </span>
                                        </div>

                                        <p className="text-xs text-blue-200 mt-2 font-medium">"{req.question}"</p>

                                        <div className="flex items-center justify-between mt-3.5 pt-2 border-t border-blue-950/60">
                                            <div className="flex gap-1.5">
                                                {req.drawnCards.map((c, i) => (
                                                    <span key={i} className="text-[9px] bg-blue-950/40 border border-blue-900/40 text-blue-300 px-2 py-0.5 rounded">
                                                        {c.name}
                                                    </span>
                                                ))}
                                            </div>

                                            {req.status === 'PENDING' ? (
                                                <button
                                                    id={`btn-reply-req-${req.id}`}
                                                    onClick={() => {
                                                        setReplyingReq(req);
                                                        setReplyText('');
                                                    }}
                                                    className="bg-blue-900/30 border border-blue-800 text-blue-200 hover:bg-blue-900 hover:text-white px-3 py-1 rounded text-[10px] font-semibold transition-all cursor-pointer"
                                                >
                                                    Write Reply
                                                </button>
                                            ) : (
                                                <span className="text-[9px] text-blue-500 italic">Replied</span>
                                            )}
                                        </div>

                                        {req.status === 'REPLIED' && (
                                            <div className="mt-3 bg-[#06030c] border border-blue-950/40 rounded p-2 text-[11px] text-blue-300/80 leading-relaxed whitespace-pre-line">
                                                <span className="text-[8px] font-bold tracking-wider text-blue-500 block mb-0.5">YOUR RESPONSE:</span>
                                                {req.replyText}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Reply Composition Box (Col 9-12) */}
                    <div className="lg:col-span-4">
                        <AnimatePresence mode="wait">
                            {replyingReq ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="bg-[#0a0512] border border-blue-500/30 rounded-xl p-5 space-y-4 blue-glow"
                                >
                                    <div className="flex items-center justify-between pb-2 border-b border-blue-950">
                                        <span className="text-xs font-bold text-blue-300">ANSWERING REQ N° {replyingReq.id}</span>
                                        <button onClick={() => setReplyingReq(null)} className="text-blue-500 hover:text-blue-300 text-xs font-bold">✕</button>
                                    </div>

                                    <div className="text-xs bg-[#030008] border border-blue-950 rounded p-3 text-blue-400">
                                        <p className="font-bold text-blue-300 mb-1">User Question:</p>
                                        <p className="italic">"{replyingReq.question}"</p>
                                        <p className="font-bold text-blue-300 mt-2 mb-1">Drawn Cards:</p>
                                        <p className="font-mono text-[10px]">{replyingReq.drawnCards.map(c => c.name).join(', ')}</p>
                                    </div>

                                    <form onSubmit={handleReplyRequest} className="space-y-4">
                                        <div>
                                            <label className="block text-[10px] font-bold tracking-widest text-blue-400 mb-1">BESPOKE INTERPRETATION</label>
                                            <textarea
                                                id="reply-textarea"
                                                required
                                                rows={6}
                                                value={replyText}
                                                onChange={(e) => setReplyText(e.target.value)}
                                                placeholder="Type the formal spiritual guidance or interpretation for the seeker..."
                                                className="w-full bg-[#030008] border border-blue-950 rounded py-2 px-3 text-xs text-blue-100 focus:outline-none focus:border-blue-600 resize-none"
                                            />
                                        </div>

                                        <button
                                            id="btn-submit-reply"
                                            type="submit"
                                            className="w-full bg-gradient-to-r from-emerald-800 to-emerald-600 hover:from-emerald-700 hover:to-emerald-500 text-white font-semibold text-xs py-2 rounded transition-all cursor-pointer flex items-center justify-center gap-1.5"
                                        >
                                            <Send className="w-3.5 h-3.5" /> Dispatch Revelation
                                        </button>
                                    </form>
                                </motion.div>
                            ) : (
                                <div className="bg-[#0a0512] border border-blue-950 rounded-xl p-5 text-center text-xs text-blue-500/60 py-12">
                                    Select "Write Reply" on any pending seeker consultation in the list.
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            )}

            {/* TAB CONTENT: DECKS & CARDS */}
            {activeTab === 'decks' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Deck management, details (Col 1-8) */}
                    <div className="lg:col-span-8 bg-[#0a0512] border border-blue-950 rounded-xl p-5 space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-blue-950/60 gap-4">
                            <div>
                                <span className="text-xs font-bold text-blue-400 block mb-1">DECK INVENTORY</span>
                                <div className="flex items-center gap-2">
                                    <select
                                        id="deck-select"
                                        value={selectedDeckId}
                                        onChange={(e) => setSelectedDeckId(parseInt(e.target.value))}
                                        className="bg-[#030008] border border-blue-950 rounded py-1 px-3 text-xs text-blue-200 focus:outline-none focus:border-blue-600"
                                    >
                                        {decksList.map(d => (
                                            <option key={d.id} value={d.id}>{d.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <button onClick={fetchDeckAndCards} disabled={loadingDeck} className="text-blue-500 hover:text-blue-400 p-1">
                                    <RefreshCw className={`w-4 h-4 ${loadingDeck ? 'animate-spin' : ''}`} />
                                </button>
                            </div>
                        </div>

                        {/* List of current cards */}
                        <div>
                            <span className="text-[10px] font-bold text-blue-400 tracking-widest block mb-3">CURRENT CARDS IN DECK ({deckCards.length})</span>
                            {loadingDeck ? (
                                <div className="py-12 text-center text-xs text-blue-500/50">Gathering cards from chest...</div>
                            ) : deckCards.length === 0 ? (
                                <div className="py-12 text-center text-xs text-blue-500/50">This deck is currently empty. Add cards using the form.</div>
                            ) : (
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[400px] overflow-y-auto pr-1">
                                    {deckCards.map((card) => (
                                        <div key={card.id} className="bg-[#030008] border border-blue-950/60 rounded p-2.5 text-left flex flex-col justify-between">
                                            <div>
                                                <span className="text-[8px] text-blue-500 font-bold block">{card.type} ARCANA</span>
                                                <h4 className="font-serif text-xs font-bold text-blue-200 mt-0.5">{card.name}</h4>
                                                <p className="text-[10px] text-blue-400/80 mt-1 line-clamp-2 italic">"{card.description}"</p>
                                            </div>
                                            <div className="border-t border-blue-950/40 mt-2 pt-1.5 flex flex-col gap-0.5 text-[8px] text-blue-500">
                                                <span className="truncate">Upright: {card.meaningUpright || 'None'}</span>
                                                <span className="truncate">Reversed: {card.meaningReversed || 'None'}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Builder Add forms (Col 9-12) */}
                    <div className="lg:col-span-4 space-y-6">
                        {/* Form 1: Add Deck */}
                        <div className="bg-[#0a0512] border border-blue-950 rounded-xl p-5 space-y-4">
                            <h4 className="font-serif text-xs font-bold text-blue-300 pb-2 border-b border-blue-950 flex items-center gap-1.5">
                                <Plus className="w-3.5 h-3.5 text-blue-400" /> Construct New Deck
                            </h4>

                            <form onSubmit={handleAddDeck} className="space-y-3">
                                <div>
                                    <input
                                        id="new-deck-name"
                                        type="text"
                                        required
                                        value={newDeckName}
                                        onChange={(e) => setNewDeckName(e.target.value)}
                                        placeholder="Deck name (e.g. Crowley Thoth)"
                                        className="w-full bg-[#030008] border border-blue-950 rounded py-1.5 px-3.5 text-xs text-blue-100 focus:outline-none focus:border-blue-600 placeholder-blue-900/50"
                                    />
                                </div>
                                <div>
                                    <textarea
                                        id="new-deck-description"
                                        rows={2}
                                        value={newDeckDesc}
                                        onChange={(e) => setNewDeckDesc(e.target.value)}
                                        placeholder="Provide mystical description..."
                                        className="w-full bg-[#030008] border border-blue-950 rounded py-1.5 px-3.5 text-xs text-blue-100 focus:outline-none focus:border-blue-600 placeholder-blue-900/50 resize-none"
                                    />
                                </div>
                                <button
                                    id="btn-create-deck-submit"
                                    type="submit"
                                    className="w-full bg-blue-900/40 hover:bg-blue-900 text-blue-200 hover:text-white font-semibold text-xs py-1.5 rounded transition-all border border-blue-800/50"
                                >
                                    Architect Deck
                                </button>
                            </form>
                        </div>

                        {/* Form 2: Add Card */}
                        <div className="bg-[#0a0512] border border-blue-950 rounded-xl p-5 space-y-4">
                            <h4 className="font-serif text-xs font-bold text-blue-300 pb-2 border-b border-blue-950 flex items-center gap-1.5">
                                <Plus className="w-3.5 h-3.5 text-blue-400" /> Forge card in Deck
                            </h4>

                            <form onSubmit={handleAddCard} className="space-y-3">
                                <div>
                                    <label className="block text-[8px] font-bold text-blue-400 tracking-wider mb-0.5">CARD NAME</label>
                                    <input
                                        id="new-card-name"
                                        type="text"
                                        required
                                        value={newCardName}
                                        onChange={(e) => setNewCardName(e.target.value)}
                                        placeholder="e.g. Ace of Swords"
                                        className="w-full bg-[#030008] border border-blue-950 rounded py-1.5 px-3 text-xs text-blue-100 focus:outline-none focus:border-blue-600 placeholder-blue-900/40"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[8px] font-bold text-blue-400 tracking-wider mb-1">ARCANA TYPE</label>
                                    <div className="flex gap-1.5">
                                        <button
                                            id="btn-type-major"
                                            type="button"
                                            onClick={() => setNewCardType('MAJOR')}
                                            className={`flex-1 py-1 rounded border text-[9px] font-bold transition-all ${newCardType === 'MAJOR' ? 'bg-blue-900/40 border-blue-500 text-blue-200' : 'bg-black border-blue-950 text-blue-500/40'
                                                }`}
                                        >
                                            MAJOR
                                        </button>
                                        <button
                                            id="btn-type-minor"
                                            type="button"
                                            onClick={() => setNewCardType('MINOR')}
                                            className={`flex-1 py-1 rounded border text-[9px] font-bold transition-all ${newCardType === 'MINOR' ? 'bg-blue-900/40 border-blue-500 text-blue-200' : 'bg-black border-blue-950 text-blue-500/40'
                                                }`}
                                        >
                                            MINOR
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[8px] font-bold text-blue-400 tracking-wider mb-0.5">ESOTERIC DESCRIPTION</label>
                                    <textarea
                                        id="new-card-description"
                                        rows={2}
                                        value={newCardDesc}
                                        onChange={(e) => setNewCardDesc(e.target.value)}
                                        placeholder="Core description..."
                                        className="w-full bg-[#030008] border border-blue-950 rounded py-1.5 px-3 text-xs text-blue-100 focus:outline-none focus:border-blue-600 placeholder-blue-900/40 resize-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[8px] font-bold text-blue-400 tracking-wider mb-0.5">UPRIGHT MEANING</label>
                                    <input
                                        id="new-card-meaning-upright"
                                        type="text"
                                        value={newCardUpright}
                                        onChange={(e) => setNewCardUpright(e.target.value)}
                                        placeholder="Quick upright meaning..."
                                        className="w-full bg-[#030008] border border-blue-950 rounded py-1.5 px-3 text-xs text-blue-100 focus:outline-none focus:border-blue-600 placeholder-blue-900/40"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[8px] font-bold text-blue-400 tracking-wider mb-0.5">REVERSED MEANING</label>
                                    <input
                                        id="new-card-meaning-reversed"
                                        type="text"
                                        value={newCardReversed}
                                        onChange={(e) => setNewCardReversed(e.target.value)}
                                        placeholder="Quick reversed meaning..."
                                        className="w-full bg-[#030008] border border-blue-950 rounded py-1.5 px-3 text-xs text-blue-100 focus:outline-none focus:border-blue-600 placeholder-blue-900/40"
                                    />
                                </div>

                                <button
                                    id="btn-forge-card"
                                    type="submit"
                                    className="w-full bg-blue-900/60 hover:bg-blue-800 text-white font-semibold text-xs py-2 rounded transition-all cursor-pointer"
                                >
                                    Forge Card Art
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}