"use client";
import { AccountRole, AccountType } from "@/api/type";
import { Edit3, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { updateUser } from "../AdminPanel/action";
import { toast } from "sonner";

interface UserBoxProp {
  allUsers: AccountType[];
}

export default function UsersBox({ allUsers }: UserBoxProp) {
  const [editingUser, setEditingUser] = useState<AccountType | null>(null);
  const [editRole, setEditRole] = useState<AccountRole>("USER");

  const handleUpdateUser = async () => {
    if (editingUser == null) return;

    const res = await updateUser({ role: editRole }, editingUser?.id);
    if (res.success) {
      toast.success(res.message ?? "User updated successfully");
    } else {
      toast.error(res.message ?? "User failed to update");
    }
  };

  return (
    <>
      <main className="space-y-6 mx-auto my-auto w-full p-4">
        <h2 className="font-serif text-3xl font-bold italic text-white-200 flex items-center gap-2">
          <User className="w-6 h-6 text-white-400" />
          All Registered Users
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* List Table (Col 1-8) */}
          <div className="lg:col-span-8 bg-[#0a0512] border border-blue-950 rounded-xl p-5 h-100 overflow-y-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-blue-950 text-white-400 font-bold tracking-wider text-[10px]">
                    <th className="py-2.5 px-3">ID</th>
                    <th className="py-2.5 px-3">NAME</th>
                    <th className="py-2.5 px-3">EMAIL</th>
                    <th className="py-2.5 px-3">ROLE</th>
                    <th className="py-2.5 px-3 text-right">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-950/40 text-white-200">
                  {allUsers.map((usr, index) => (
                    <tr
                      key={usr.id}
                      className="hover:bg-blue-950/15 transition-colors"
                    >
                      <td className="py-3 px-3 font-mono">{index + 1}</td>
                      <td className="py-3 px-3 font-semibold">{usr.name}</td>
                      <td className="py-3 px-3 text-white-300">{usr.email}</td>
                      <td className="py-3 px-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-widest ${
                            usr.role === "ADMIN"
                              ? "bg-green-900 border border-green-600 text-white-100"
                              : usr.role === "USER"
                                ? "bg-pink-950 border border-pink-800 text-white-400"
                                : "bg-yellow-950 border border-yellow-800 text-white-400"
                          }`}
                        >
                          {usr.role}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          id={`btn-edit-usr-${usr.id}`}
                          onClick={() => {
                            setEditingUser(usr);
                          }}
                          className="bg-purple-950/40 border border-purple-900/60 text-white-300 hover:text-white hover:border-purple-600 px-2.5 py-1 rounded text-[12px] transition-all flex items-center gap-1 ml-auto cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" /> Edit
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
                    <span className="text-sm font-bold text-white-300">
                      EDIT USER N° {editingUser.id}
                    </span>
                    <button
                      onClick={() => setEditingUser(null)}
                      className="text-white-500 hover:text-white-300 text-sm font-bold"
                    >
                      ✕
                    </button>
                  </div>

                  <form className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest text-white-400 mb-1">
                        DISPLAY NAME
                      </label>
                      <input
                        id="edit-user-name"
                        type="text"
                        required
                        value={editingUser.name}
                        disabled
                        className="w-full bg-[#030008] border border-blue-950 rounded py-2 px-3 text-sm text-white-100 focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold tracking-widest text-white-400 mb-1">
                        EMAIL ADDRESS
                      </label>
                      <input
                        id="edit-user-email"
                        type="email"
                        required
                        value={editingUser.email}
                        disabled
                        className="w-full bg-[#030008] border border-blue-950 rounded py-2 px-3 text-sm text-white-100 focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold tracking-widest text-white-400 mb-2">
                        SANCTUARY ROLE
                      </label>
                      <div className="flex gap-2">
                        <button
                          id="btn-role-user"
                          type="button"
                          onClick={() => setEditRole("USER")}
                          className={`flex-1 py-1.5 rounded border text-[10px] font-bold tracking-widest transition-all ${
                            editRole === "USER"
                              ? "bg-pink-900 border-pink-500 text-white-300"
                              : "bg-black border-blue-950 text-white-500/40"
                          }`}
                        >
                          USER
                        </button>
                        <button
                          id="btn-role-admin"
                          type="button"
                          onClick={() => setEditRole("ADMIN")}
                          className={`flex-1 py-1.5 rounded border text-[10px] font-bold tracking-widest transition-all ${
                            editRole === "ADMIN"
                              ? "bg-green-950/60 border-green-500 text-white-300"
                              : "bg-black border-blue-950 text-white-500/40"
                          }`}
                        >
                          ADMIN
                        </button>
                        <button
                          id="btn-role-reader"
                          type="button"
                          onClick={() => setEditRole("READER")}
                          className={`flex-1 py-1.5 rounded border text-[10px] font-bold tracking-widest transition-all ${
                            editRole === "READER"
                              ? "bg-yellow-950/60 border-yellow-500 text-white-300"
                              : "bg-black border-blue-950 text-white-500/40"
                          }`}
                        >
                          READER
                        </button>
                      </div>
                    </div>

                    <button
                      id="btn-update-user-submit"
                      type="button"
                      onClick={handleUpdateUser}
                      className="w-full bg-gradient-to-r from-blue-800 to-blue-600 hover:from-blue-700 hover:to-blue-500 text-white font-semibold text-sm py-2 rounded transition-all cursor-pointer"
                    >
                      Apply Alterations
                    </button>
                  </form>
                </motion.div>
              ) : (
                <div className="bg-[#0a0512] border border-blue-950 rounded-xl p-5 text-center text-sm text-white-500/60 py-12">
                  Select a registered seeker from the ledger to adjust roles or
                  info.
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </>
  );
}
