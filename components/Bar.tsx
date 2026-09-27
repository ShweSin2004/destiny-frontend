"use client";
import { motion } from "motion/react";
import { useSession, signOut } from "next-auth/react";
import { User as UserIcon } from "lucide-react";

export default function Bar() {
  const { data: session } = useSession();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <>
      <div className="flex items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-4">
          <motion.div
            animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-900 to-black-600 flex items-center justify-center border border-blue-400/30 shadow-[0_0_15px_rgba(124,58,237,0.2)]"
          >
            <span className="text-xl font-serif font-bold italic text-white-100">
              D
            </span>
          </motion.div>
          <div>
            <h1 className="font-serif text-3xl font-bold italic tracking-widest uppercase text-white-200">
              DESTINY
            </h1>
            <p className="text-[10px] tracking-widest text-white-500 font-bold">
              ESOTERIC TAROT SERVICES
            </p>
          </div>
        </div>

        {session?.user != null && (
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 border-r border-blue-900/30 pr-4">
              <div className="w-10 h-10 rounded-full bg-blue-950 border border-blue-900/50 flex items-center justify-center">
                <UserIcon className="w-6 h-6 text-white-400" />
              </div>
              <div className="text-left flex flex-col gap-2">
                <div className="flex gap-2 align-center">
                  <p className="font-semibold text-white-200">
                    {session.user.name}
                  </p>
                  <span
                    className={`text-[12px] px-2 py-0.5 border font-semibold rounded-4xl ${session.user.role === "ADMIN" ? "text-green-400 border-green-600/30" : session.user.role === "READER" ? "text-yellow-400 border-yellow-600/30" : "text-pink-400 border-pink-600/30"}`}
                  >
                    {session.user.role}
                  </span>
                </div>
                <span className="text-[12px] text-white-500/80 font-mono">
                  {session.user.email}
                </span>
              </div>
            </div>

            <button
              id="btn-logout"
              onClick={handleLogout}
              className="px-4 py-2 border border-blue-900/50 hover:bg-blue-950 transition-all text-sm rounded-full font-semibold cursor-pointer text-white-300 hover:text-white"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
