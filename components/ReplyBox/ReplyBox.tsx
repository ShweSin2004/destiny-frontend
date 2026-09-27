"use client";
import { motion, AnimatePresence } from "motion/react";
import { Send } from "lucide-react";
import { ReadingRequests } from "@/api/type";
import { useState } from "react";
import { changeReadingRequestStatus, sendReply } from "./action";
import { toast } from "sonner";

interface ReplyBoxProp {
  open: boolean;
  setOpen: (open: boolean) => void;
  readingRequest: ReadingRequests | null;
  onSuccess: () => Promise<void>;
}

export default function ReplyBox({
  open,
  setOpen,
  readingRequest,
  onSuccess
}: ReplyBoxProp) {
  const [replyText, setReplyText] = useState("");

  const handleReplyRequest = async () => {
    if (!readingRequest || !replyText) {
      toast.error("Fields cannot be empty");
      return;
    }
    await sendReply({
      originalMessage: readingRequest.requestQuestion,
      replyMessage: replyText,
      recipientName: readingRequest.user.name,
      senderName: readingRequest.reader.name,
      senderEmail: readingRequest?.user.email,
    }).then(() => {
      toast.success("Success Send!");
    });
    await changeReadingRequestStatus(readingRequest.id, "COMPLETED");
    await onSuccess();
    setOpen(false);
  };
  
  return (
    <>
      {open && readingRequest && (
        <div className="lg:col-span-4 w-full">
          <AnimatePresence mode="wait">
            {readingRequest ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-[#0a0512] border border-blue-500/30 rounded-xl p-5 space-y-4 blue-glow"
              >
                <div className="flex items-center justify-between pb-2 border-b border-blue-950">
                  <span className="text-sm font-bold text-white-300">
                    ANSWERING REQ N° {readingRequest.id}
                  </span>
                  <button
                    onClick={() => setOpen(false)}
                    className="text-white-500 hover:text-white-300 text-sm font-bold"
                  >
                    ✕
                  </button>
                </div>

                <div className="9pop[]otext-sm bg-[#030008] border border-blue-950 rounded p-3 text-white-400">
                  <p className="font-bold text-white-300 mb-1">User Question:</p>
                  <p className="italic">"{readingRequest.requestQuestion}"</p>
                </div>

                <form className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest text-white-400 mb-1">
                      BESPOKE INTERPRETATION
                    </label>
                    <textarea
                      id="reply-textarea"
                      required
                      rows={6}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Type the formal spiritual guidance or interpretation for the seeker..."
                      className="w-full bg-[#030008] border border-blue-950 rounded py-2 px-3 text-sm text-white-100 focus:outline-none focus:border-blue-600 resize-none"
                    />
                  </div>

                  <button
                    id="btn-submit-reply"
                    type="button"
                    onClick={handleReplyRequest}
                    className="w-full bg-gradient-to-r from-emerald-800 to-emerald-600 hover:from-emerald-700 hover:to-emerald-500 text-white font-semibold text-sm py-2 rounded transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Dispatch Revelation
                  </button>
                </form>
              </motion.div>
            ) : (
              <div className="bg-[#0a0512] border border-blue-950 rounded-xl p-5 text-center text-sm text-white-500/60 py-12">
                Select "Write Reply" on any pending seeker consultation in the
                list.
              </div>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
