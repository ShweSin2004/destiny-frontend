"use client";
import { ReadingRequests, ReadingStatus } from "@/api/type";
import { useEffect, useState, useTransition } from "react";
import ReplyBox from "../ReplyBox/ReplyBox";
import { getAllRequests } from "../ReadingRequestModal/action";
import { toast } from "sonner";
import { MailOpen } from "lucide-react";
import { useSession } from "next-auth/react";
import ReadingRequestMod from "../ReadingRequestModal/ReadingRequestModal";

export default function AllRequests() {
  const [replyModalOpen, setReplyModalOpen] = useState(false);
  const [editReadingRequest, setEditReadingRequest] =
    useState<ReadingRequests | null>(null);
  const [status, setStatus] = useState<ReadingStatus | null>(null);
  const [allRequests, setAllRequests] = useState<ReadingRequests[] | null>(
    null,
  );
  const [requestModalOpen, setRequestModalOpen] = useState(false);

  const session = useSession();

  const loadRequests = async () => {
    const res = await getAllRequests(status);
    if (res.success) {
      setAllRequests(res.data);
    } else {
      toast.error("Failed to fetch reading requests");
    }
  };

  useEffect(() => {
    loadRequests();
  }, [status]);

  return (
    <>
      <main className="space-y-6 mx-auto my-auto w-full p-4">
        <div>
          <h2 className="font-serif text-3xl font-bold italic text-white-200 flex items-center gap-2">
            <MailOpen className="w-6 h-6 text-white-400" />
            All Reading Requests
          </h2>
          <p className="text-blue-400/70 mt-1">
            All the souls searching for your guidance. Show them the way to the
            light with your guidance
          </p>
        </div>
        <div className="flex w-full gap-6 justify-between">
          {/* Requests Ledger (Col 1-8) */}
          <div className="lg:col-span-8 w-2/3 bg-[#0a0512] h-120 overflow-y-auto  border border-blue-950 rounded-xl p-5">
            {!allRequests || allRequests.length < 1 ? (
              <div className="p-12 text-center text-white-500/50">
                No formal consultations submitted.
              </div>
            ) : (
              <div className="space-y-3.5 pr-1">
                <div className="flex gap-2 bg-[#0a0512] border border-blue-950 p-1 rounded-lg">
                  <button
                    id="tab-all"
                    onClick={() => setStatus(null)}
                    className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-sm font-semibold tracking-wider transition-colors cursor-pointer ${
                      status === null
                        ? "bg-blue-900/60 text-white"
                        : "text-white-400 hover:text-white-300"
                    }`}
                  >
                    All
                  </button>

                  <button
                    id="tab-completed"
                    onClick={() => setStatus("COMPLETED")}
                    className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-sm font-semibold tracking-wider transition-colors cursor-pointer ${
                      status === "COMPLETED"
                        ? "bg-blue-900/60 text-white"
                        : "text-white-400 hover:text-white-300"
                    }`}
                  >
                    Completed
                  </button>

                  <button
                    id="tab-pending"
                    onClick={() => setStatus("PENDING")}
                    className={`flex items-center gap-1 px-4 py-1.5 rounded-md text-sm font-semibold tracking-wider transition-colors cursor-pointer ${
                      status === "PENDING"
                        ? "bg-blue-900/60 text-white"
                        : "text-white-400 hover:text-white-300"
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
                    <div className="flex items-center items-center gap-2 text-[14px]">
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
                      <p className="text-white-200 mt-2 font-medium">
                        "{req.requestQuestion}"
                      </p>

                      <div className="flex gap-2">
                        <button
                          id={`btn-reply-req-${req.id}`}
                          type="button"
                          onClick={() => {
                            setReplyModalOpen(true);
                            setEditReadingRequest(req);
                          }}
                          hidden={
                            req.status === "COMPLETED" ||
                            session.data?.user.role !== "READER"
                          }
                          className="bg-purple-900/30 border border-purple-800 text-purple-200 hover:bg-purple-900 hover:text-white px-3 py-1 rounded text-[14px] font-semibold transition-all cursor-pointer"
                        >
                          Write Reply
                        </button>

                        <button
                          id={`btn-reply-req-${req.id}`}
                          type="button"
                          onClick={() => {
                            setRequestModalOpen(true);
                            setEditReadingRequest(req);
                          }}
                          hidden={
                            req.status === "COMPLETED" ||
                            session.data?.user.role == "READER"
                          }
                          className="bg-green-900/30 border flex border-green-800 text-purple-200 hover:bg-green-900 hover:text-white px-3 py-1 rounded text-[14px] font-semibold transition-all cursor-pointer"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reply Composition Box (Col 9-12) */}
          <div className="flex flex-col w-1/3 gap-4">
            {replyModalOpen && (
              <ReplyBox
                open={replyModalOpen}
                setOpen={setReplyModalOpen}
                readingRequest={editReadingRequest}
                onSuccess={loadRequests}
              />
            )}

            {requestModalOpen && (
              <ReadingRequestMod
                open={requestModalOpen}
                setOpen={setRequestModalOpen}
                reader={editReadingRequest?.reader ?? null}
                reading={editReadingRequest}
                onSuccess={loadRequests}
              />
            )}
          </div>
        </div>
      </main>
    </>
  );
}
