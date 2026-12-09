import { FormEvent, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Archive, Paperclip, Search, Send, Smile, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { Avatar, Card, EmptyState, PageLoader, PillTabs } from "@/components/ui";
import { chatApi } from "@/services";
import { useFetch, useDebounce } from "@/hooks/useFetch";
import { useAuth } from "@/context/AuthContext";
import { errMsg } from "@/lib/api";
import { cn, formatDate } from "@/lib/utils";

const shortTime = (d: string) => { const dt = new Date(d); const same = dt.toDateString() === new Date().toDateString(); return same ? dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : formatDate(d, { month: "short", day: "numeric" }); };

const Messages = () => {
  const { user } = useAuth();
  const [sp, setSp] = useSearchParams();
  const active = sp.get("c") || "";
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const s = useDebounce(search);
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<any[]>([]);
  const [peer, setPeer] = useState<any>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const { data: list, reload } = useFetch<any>(() => chatApi.conversations({ filter, search: s }), [filter, s]);

  // start a conversation via ?to=<userId>
  useEffect(() => {
    const to = sp.get("to");
    if (to) chatApi.start({ to }).then((r) => setSp({ c: r.data.data._id }, { replace: true })).catch((e) => toast.error(errMsg(e)));
  }, []); // eslint-disable-line

  const load = async (id: string) => { try { const r = await chatApi.messages(id); setMsgs(r.data.data); setPeer(r.data.peer); reload(); } catch (e) { toast.error(errMsg(e)); } };
  useEffect(() => { if (!active) return; load(active); const t = setInterval(() => load(active), 8000); return () => clearInterval(t); }, [active]); // eslint-disable-line
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs.length]);

  const send = async (e: FormEvent) => {
    e.preventDefault(); if (!text.trim()) return;
    const t = text; setText("");
    try { await chatApi.send(active, t); await load(active); } catch (er) { toast.error(errMsg(er)); setText(t); }
  };
  const unreadTotal = list?.totalUnread || 0;

  return (
    <Card className="grid h-[calc(100vh-8rem)] min-h-[520px] grid-cols-1 overflow-hidden p-0 md:grid-cols-[340px_1fr]">
      <div className={cn("flex flex-col border-r border-slate-100", active && "hidden md:flex")}>
        <div className="p-4"><div className="mb-3 flex items-center gap-2"><h1 className="text-2xl font-extrabold">Messages</h1>{unreadTotal > 0 && <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">{unreadTotal}</span>}</div>
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3"><Search className="h-4 w-4 text-ink-mute" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search conversations…" className="w-full bg-transparent py-2 text-sm outline-none" /></div>
          <PillTabs className="mt-3" value={filter} onChange={setFilter} items={[{ key: "all", label: "All" }, { key: "unread", label: "Unread", count: unreadTotal }, { key: "archived", label: "Archived" }]} /></div>
        <div className="flex-1 overflow-y-auto">
          {list?.data?.map((c: any) => (
            <button key={c._id} onClick={() => setSp({ c: c._id })} className={cn("flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-brand-50/60", active === c._id && "bg-brand-50")}>
              <Avatar src={c.with?.avatar} name={c.with?.fullName} size={46} />
              <div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-2"><b className="truncate">{c.with?.fullName}</b><span className="shrink-0 text-xs text-ink-mute">{c.lastMessage?.at && shortTime(c.lastMessage.at)}</span></div>
                <div className="flex items-center justify-between gap-2"><span className="truncate text-sm text-ink-soft">{c.lastMessage?.text || "No messages yet"}</span>{c.unread > 0 && <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 px-1 text-xs font-bold text-white">{c.unread}</span>}</div></div>
            </button>))}
          {list && !list.data.length && <p className="p-8 text-center text-sm text-ink-soft">No conversations</p>}
        </div>
      </div>
      <div className={cn("flex min-h-0 flex-col", !active && "hidden md:flex")}>
        {!active ? <div className="m-auto"><EmptyState title="Select a conversation" text="Choose a chat from the left or message someone from their profile." /></div> : !peer ? <PageLoader /> : (<>
          <div className="flex items-center gap-3 border-b border-slate-100 p-4"><button className="md:hidden" onClick={() => setSp({})} aria-label="Back"><ArrowLeft className="h-5 w-5" /></button><Avatar src={peer.avatar} name={peer.fullName} size={46} />
            <div className="flex-1"><b className="text-lg">{peer.fullName}</b><div className="text-sm text-ink-soft">{peer.headline || (peer.role === "employer" ? "Employer" : "Job Seeker")}</div></div>
            <button onClick={async () => { await chatApi.archive(active, filter !== "archived"); toast.success(filter === "archived" ? "Restored" : "Archived"); setSp({}); reload(); }} className="rounded-full p-2 hover:bg-slate-100" aria-label="Archive"><Archive className="h-5 w-5" /></button></div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/50 p-5">
            {msgs.map((m, i) => { const mine = m.sender === user?._id; const newDay = i === 0 || new Date(msgs[i - 1].createdAt).toDateString() !== new Date(m.createdAt).toDateString();
              return (<div key={m._id}>{newDay && <div className="my-3 text-center"><span className="rounded-full bg-white px-4 py-1 text-xs text-ink-soft shadow-sm">{formatDate(m.createdAt)}</span></div>}
                <div className={cn("flex", mine ? "justify-end" : "justify-start")}><div className={cn("max-w-[75%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm", mine ? "bg-brand-100" : "bg-white shadow-sm")}>{m.text}<div className="mt-1 text-right text-[11px] text-ink-mute">{new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}{mine && (m.readBy?.length > 1 ? " ✓✓" : " ✓")}</div></div></div></div>); })}
            <div ref={bottom} />
          </div>
          <form onSubmit={send} className="flex items-center gap-2 border-t border-slate-100 p-3"><button type="button" className="rounded-full p-2 text-ink-soft hover:bg-slate-100" aria-label="Attach" onClick={() => toast("Attachments coming soon")}><Paperclip className="h-5 w-5" /></button>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message…" maxLength={4000} className="flex-1 rounded-full border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500" /><Smile className="h-5 w-5 text-ink-mute" />
            <button className="gradient-green flex h-11 w-11 items-center justify-center rounded-full text-white" aria-label="Send"><Send className="h-5 w-5" /></button></form>
        </>)}
      </div>
    </Card>
  );
};
export default Messages;
