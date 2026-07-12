'use client'
import { motion } from 'motion/react';
import { useSession, signOut } from 'next-auth/react';
import { User as UserIcon } from 'lucide-react'
import { useRouter } from 'next/navigation';

export default function Bar() {

    const { data: session, update } = useSession()

    const router = useRouter();

    const handleLogout = async () => {
        await signOut();
        await update({user: null});
        router.push('/login-register');
    }

    return (
        <>
            <div className="flex items-center justify-between gap-4 p-5">
                <div className="flex items-center gap-4">
                    <motion.div
                        animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-900 to-black-600 flex items-center justify-center border border-blue-400/30 shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                    >
                        <span className="text-lg font-serif font-bold italic text-blue-100">D</span>
                    </motion.div>
                    <div>
                        <h1 className="font-serif text-2xl font-bold italic tracking-widest uppercase text-blue-200">
                            DESTINY
                        </h1>
                        <p className="text-[8px] tracking-widest text-blue-500 font-bold">ESOTERIC TAROT SERVICES</p>
                    </div>
                </div>

                {session?.user != null &&

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center gap-2 border-r border-blue-900/30 pr-4">
                            <div className="w-8 h-8 rounded-full bg-blue-950 border border-blue-900/50 flex items-center justify-center">
                                <UserIcon className="w-4 h-4 text-blue-400" />
                            </div>
                            <div className="text-left">
                                <p className="text-xs font-semibold text-blue-200 leading-none">{session.user.name}</p>
                                <span className="text-[9px] text-blue-500/80 font-mono">{session.user.email}</span>
                            </div>
                        </div>

                        <button
                            id="btn-logout"
                            onClick={handleLogout}
                            className="px-4 py-2 border border-blue-900/50 hover:bg-blue-950 transition-all text-xs rounded-full font-semibold cursor-pointer text-blue-300 hover:text-white"
                        >
                            Logout
                        </button>
                    </div>
                }
            </div>
        </>
    )
}