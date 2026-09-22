"use client";
import { ReadingRequests, ReadingStatus } from "@/api/type";
import { useEffect, useState, useTransition } from "react";
import ReplyBox from "../ReplyBox/ReplyBox";
import { getAllRequests } from "./action";
import { toast } from "sonner";
import { Mail, MailOpen } from "lucide-react";

export default function AllRequests() {
  const [replyModalOpen, setReplyModalOpen] = useState(false);
  const [editReadingRequest, setEditReadingRequest] =
    useState<ReadingRequests | null>(null);
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<ReadingStatus | null>(null);
  const [allRequests, setAllRequests] = useState<ReadingRequests[] | null>(
    null,
  );

  useEffect(() => {
    startTransition(async () => {
      const res = await getAllRequests(status);
      if (res.success) {
        toast.success(res.message ?? "Fetch reading requests successfullly.");
        console.log(res.data, "data..");
        setAllRequests(res.data);
      } else {
        toast.error(res.message ?? "Failed to fetch reading requests");
      }
    });
  }, [status]);

  return (
    <>
      <main className="space-y-6 mx-auto my-auto w-full p-4">
        <div>
          <h2 className="font-serif text-2xl font-bold italic text-blue-200 flex items-center gap-2">
            <MailOpen className="w-6 h-6 text-blue-400" />
            All Reading Requests
          </h2>
          <p className="text-xs text-blue-400/70 mt-1">
            All the souls searching for your guidance. Show them the way to the
            light with your guidance
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Requests Ledger (Col 1-8) */}
          <div className="lg:col-span-8 bg-[#0a0512] border border-blue-950 rounded-xl p-5">
            {!allRequests ? (
              <div className="py-12 text-center text-xs text-blue-500/50">
                No formal consultations submitted.
              </div>
            ) : (
              <div className="space-y-3.5 h-100 overflow-y-auto pr-1">
                <div className="flex gap-2 bg-[#0a0512] border border-blue-950 p-1 rounded-lg">
                  <button
                    id="tab-all"
                    onClick={() => setStatus(null)}
                    className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                      status === null
                        ? "bg-blue-900/60 text-white"
                        : "text-blue-400 hover:text-blue-300"
                    }`}
                  >
                    All
                  </button>

                  <button
                    id="tab-completed"
                    onClick={() => setStatus("COMPLETED")}
                    className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                      status === "COMPLETED"
                        ? "bg-blue-900/60 text-white"
                        : "text-blue-400 hover:text-blue-300"
                    }`}
                  >
                    Completed
                  </button>

                  <button
                    id="tab-pending"
                    onClick={() => setStatus("PENDING")}
                    className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                      status === "PENDING"
                        ? "bg-blue-900/60 text-white"
                        : "text-blue-400 hover:text-blue-300"
                    }`}
                  >
                    Pending
                  </button>
                </div>

                {allRequests.map((req, idx) => (
                  <div
                    key={req.id}
                    className="border rounded-lg p-4 bg-[#030008] transition-all border-blue-950"
                  >
                    <div className="flex items-center items-center gap-2 text-[10px]">
                      <div>
                        <span className="text-blue-500 font-bold">
                          REQ N° {idx + 1}
                        </span>
                        <span className="text-blue-400/60 ml-2">
                          by {req.user.name} ({req.user.email})
                        </span>
                      </div>
                      <span
                        className={`px-2 py-0.5 text-[8px] rounded font-bold tracking-widest ${
                          req.status === "COMPLETED"
                            ? "bg-emerald-950 border border-emerald-900 text-emerald-300"
                            : "bg-amber-950 border border-amber-900 text-amber-300"
                        }`}
                      >
                        {req.status}
                      </span>
                    </div>
                    <div className="flex justify-between p-1">
                      <p className="text-xs text-blue-200 mt-2 font-medium">
                        "{req.requestQuestion}"
                      </p>

                      <button
                        id={`btn-reply-req-${req.id}`}
                        onClick={() => {
                          setReplyModalOpen(true);
                          setEditReadingRequest(req);
                        }}
                        className="bg-purple-900/30 border border-purple-800 text-purple-200 hover:bg-purple-900 hover:text-white px-3 py-1 rounded text-[10px] font-semibold transition-all cursor-pointer"
                      >
                        Write Reply
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reply Composition Box (Col 9-12) */}
          <ReplyBox
            open={replyModalOpen}
            setOpen={setReplyModalOpen}
            readingRequest={editReadingRequest}
          />
        </div>
      </main>
    </>
  );
}
