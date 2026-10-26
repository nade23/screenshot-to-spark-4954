import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUp, X } from "lucide-react";
import { askProductHelper, submitShopperQuestion } from "@/lib/helper.functions";

type Msg = { role: "user" | "assistant"; content: string; handoff?: string };

export function ProductHelper({ slug, name }: { slug: string; name: string }) {
  const ask = useServerFn(askProductHelper);
  const submit = useServerFn(submitShopperQuestion);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [handoff, setHandoff] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (open) inputRef.current?.focus(); }, [open, busy]);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, busy, handoff]);

  async function send() {
    const q = input.trim();
    if (!q || busy) return;
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setBusy(true);
    setSent(false);
    try {
      const res = await ask({ data: { slug, messages: next.map(({ role, content }) => ({ role, content })) } });
      if (res.error) {
        setMessages([...next, { role: "assistant", content: res.error }]);
      } else {
        setMessages([...next, { role: "assistant", content: res.answer }]);
        setHandoff(res.unanswered ? q : null);
      }
    } catch {
      setMessages([...next, { role: "assistant", content: "Something went wrong. Please try again." }]);
    } finally {
      setBusy(false);
    }
  }

  async function sendHandoff(e: React.FormEvent) {
    e.preventDefault();
    if (!handoff) return;
    const res = await submit({ data: { slug, question: handoff, email } });
    if (res.ok) { setSent(true); setHandoff(null); }
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="mt-8 w-full btn-ghost-lux">
        Ask about this product
      </button>
    );
  }

  return (
    <div className="mt-8 border border-border bg-paper fade-up">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div>
          <p className="eyebrow text-gold">Product helper</p>
          <p className="font-serif text-lg">{name}</p>
        </div>
        <button aria-label="Close helper" onClick={() => setOpen(false)}><X className="h-4 w-4" strokeWidth={1.25} /></button>
      </div>

      <div className="max-h-80 space-y-4 overflow-y-auto px-5 py-5 text-sm">
        {messages.length === 0 && (
          <p className="text-muted-foreground">Ask anything about {name}. If I don't know, I'll pass your question to the PURETÉ team.</p>
        )}
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="ml-auto w-fit max-w-[85%] bg-primary px-4 py-2.5 text-primary-foreground">{m.content}</div>
          ) : (
            <p key={i} className="max-w-[92%] leading-relaxed">{m.content}</p>
          ),
        )}
        {busy && <p className="eyebrow animate-pulse text-muted-foreground">Considering…</p>}
        {handoff && (
          <form onSubmit={sendHandoff} className="space-y-3 border-t border-border pt-4">
            <p className="text-muted-foreground">Leave your email and our team will reply personally.</p>
            <div className="flex gap-2">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className="min-w-0 flex-1 border border-input bg-background px-3 py-2.5 outline-none focus:border-gold" />
              <button className="btn-lux px-4 py-2.5">Send</button>
            </div>
          </form>
        )}
        {sent && <p className="eyebrow text-primary">Thank you — our team will be in touch.</p>}
        <div ref={endRef} />
      </div>

      <div className="flex items-end gap-2 border-t border-border px-3 py-3">
        <textarea
          ref={inputRef}
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(); } }}
          placeholder="Your question…"
          className="max-h-28 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none"
        />
        <button aria-label="Send question" disabled={busy || !input.trim()} onClick={() => void send()} className="flex h-9 w-9 shrink-0 items-center justify-center bg-primary text-primary-foreground disabled:opacity-40">
          <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
