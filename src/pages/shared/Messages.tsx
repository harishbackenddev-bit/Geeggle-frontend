import { FormEvent, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Archive, FileText, Paperclip, Search, Send, Smile, ArrowLeft, X } from "lucide-react";
import toast from "react-hot-toast";
import { Avatar, Card, EmptyState, NoData, PageLoader, PillTabs } from "@/components/ui";
import { chatApi } from "@/services";
import { useFetch, useDebounce } from "@/hooks/useFetch";
import { useAuth } from "@/context/AuthContext";
import { errMsg } from "@/lib/api";
import { assetUrl, cn, formatDate } from "@/lib/utils";

const shortTime = (d: string) => { const dt = new Date(d); const same = dt.toDateString() === new Date().toDateString(); return same ? dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : formatDate(d, { month: "short", day: "numeric" }); };

const MAX_FILES = 5, MAX_MB = 10;
const ALLOWED = /\.(pdf|docx?|xlsx?|pptx?|txt|csv|jpe?g|png|webp)$/i;
const isImage = (n: string) => /\.(jpe?g|png|webp)$/i.test(n);
const sizeLabel = (b = 0) => (b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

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
  const [files, setFiles] = useState<File[]>([]);
  const [sending, setSending] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const { data: list, reload } = useFetch<any>(() => chatApi.conversations({ filter, search: s }), [filter, s]);

  // start a conversation via ?to=<userId>
  useEffect(() => {
    const to = sp.get("to");
    if (to) chatApi.start({ to }).then((r) => setSp({ c: r.data.data._id }, { replace: true })).catch((e) => toast.error(errMsg(e)));
  }, []); // eslint-disable-line

  const load = async (id: string) => { try { const r = await chatApi.messages(id); setMsgs(r.data.data); setPeer(r.data.peer); reload(); } catch (e) { toast.error(errMsg(e)); } };
  useEffect(() => { if (!active) return; load(active); const t = setInterval(() => load(active), 8000); return () => clearInterval(t); }, [active]); // eslint-disable-line
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs.length]);

  const pick = (list: FileList | null) => {
    if (!list) return;
    const next = [...files];
    for (const f of Array.from(list)) {
      if (!ALLOWED.test(f.name)) { toast.error(`${f.name}: file type not allowed`); continue; }
      if (f.size > MAX_MB * 1024 * 1024) { toast.error(`${f.name} is larger than ${MAX_MB}MB`); continue; }
      if (next.length >= MAX_FILES) { toast.error(`You can attach up to ${MAX_FILES} files`); break; }
      next.push(f);
    }
    setFiles(next);
  };
  const send = async (e: FormEvent) => {
    e.preventDefault(); if ((!text.trim() && !files.length) || sending) return;
    const t = text, fl = files; setText(""); setFiles([]); setSending(true);
    try { await chatApi.send(active, t, fl); await load(active); } catch (er) { toast.error(errMsg(er)); setText(t); setFiles(fl); } finally { setSending(false); }
  };
  const unreadTotal = list?.totalUnread || 0;

  return (
    <Card className="chat">
      <div className={cn("chat__list", active && "is-hidden-mobile")}>
        <div className="chat__list-head"><div className="chat__title"><h1>Messages</h1>{unreadTotal > 0 && <span className="count-dot">{unreadTotal}</span>}</div>
          <div className="searchbox searchbox--flat"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search conversations…" /></div>
          <PillTabs className="chat__filters" value={filter} onChange={setFilter} items={[{ key: "all", label: "All" }, { key: "unread", label: "Unread", count: unreadTotal }, { key: "archived", label: "Archived" }]} /></div>
        <div className="chat__convs">
          {list?.data?.map((c: any) => (
            <button type="button" key={c._id} onClick={() => setSp({ c: c._id })} className={cn("chat__conv", active === c._id && "is-active")}>
              <Avatar src={c.with?.avatar} name={c.with?.fullName} size={46} />
              <div className="chat__conv-main"><div className="chat__conv-top"><b>{c.with?.fullName}</b><span className="ui-muted">{c.lastMessage?.at && shortTime(c.lastMessage.at)}</span></div>
                <div className="chat__conv-top"><span className="ui-muted-soft chat__conv-text">{c.lastMessage?.text || "No messages yet"}</span>{c.unread > 0 && <span className="count-dot">{c.unread}</span>}</div></div>
            </button>))}
          {list && !list.data.length && <p className="ui-nodata">No conversations</p>}
        </div>
      </div>
      <div className={cn("chat__thread", !active && "is-hidden-mobile")}>
        {!active ? <div className="chat__placeholder"><EmptyState title="Select a conversation" text="Choose a chat from the left or message someone from their profile." /></div> : !peer ? <PageLoader /> : (<>
          <div className="chat__head"><button type="button" className="chat__back" onClick={() => setSp({})} aria-label="Back"><ArrowLeft size={20} /></button><Avatar src={peer.avatar} name={peer.fullName} size={46} />
            <div className="chat__peer"><b>{peer.fullName}</b><div className="ui-muted-soft">{peer.headline || (peer.role === "employer" ? "Employer" : "Job Seeker")}</div></div>
            <button type="button" onClick={async () => { await chatApi.archive(active, filter !== "archived"); toast.success(filter === "archived" ? "Restored" : "Archived"); setSp({}); reload(); }} className="ui-icon-btn" aria-label="Archive"><Archive size={20} /></button></div>
          <div className="chat__msgs">
            {!msgs.length && <NoData text="No messages yet. Say hello!" />}
            {msgs.map((m, i) => { const mine = m.sender === user?._id; const newDay = i === 0 || new Date(msgs[i - 1].createdAt).toDateString() !== new Date(m.createdAt).toDateString();
              return (<div key={m._id}>{newDay && <div className="chat__day"><span>{formatDate(m.createdAt)}</span></div>}
                <div className={cn("chat__row", mine && "is-mine")}><div className={cn("chat__bubble", mine && "is-mine")}>{m.text}
                  {m.attachments?.length > 0 && <div className="chat__files">{m.attachments.map((a: any, k: number) => isImage(a.name) ? (
                    <a key={k} href={assetUrl(a.url)} target="_blank" rel="noreferrer noopener" className="chat__img"><img src={assetUrl(a.url)} alt={a.name} /></a>
                  ) : (
                    <a key={k} href={assetUrl(a.url)} target="_blank" rel="noreferrer noopener" download={a.name} className="chat__file"><FileText size={18} /><span><b>{a.name}</b>{a.size ? <small>{sizeLabel(a.size)}</small> : null}</span></a>
                  ))}</div>}
                  <div className="chat__time">{new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}{mine && (m.readBy?.length > 1 ? " ✓✓" : " ✓")}</div></div></div></div>); })}
            <div ref={bottom} />
          </div>
          {files.length > 0 && <ul className="chat__pending">{files.map((f, i) => <li key={i}><FileText size={16} /><span>{f.name} <small>{sizeLabel(f.size)}</small></span><button type="button" aria-label="Remove" onClick={() => setFiles(files.filter((_, j) => j !== i))}><X size={14} /></button></li>)}</ul>}
          <form onSubmit={send} className="chat__form"><button type="button" className="ui-icon-btn" aria-label="Attach files" title="Attach files" onClick={() => fileRef.current?.click()}><Paperclip size={20} /></button>
            <input ref={fileRef} type="file" hidden multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.jpg,.jpeg,.png,.webp" onChange={(e) => { pick(e.target.files); e.target.value = ""; }} />
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message…" maxLength={4000} /><Smile size={20} className="ui-muted" />
            <button className="chat__send" aria-label="Send" disabled={sending}><Send size={20} /></button></form>
        </>)}
      </div>
    </Card>
  );
};
export default Messages;
