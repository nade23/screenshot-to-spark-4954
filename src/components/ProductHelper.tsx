import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { askProductHelper, submitShopperQuestion } from "@/lib/helper.functions";
import { track } from "@/lib/analytics";

type Msg = { role: "user" | "assistant"; content: string };

const suggestions = ["How do I use it?", "Is it right for my skin type?", "Can I use it with my routine?"];

function Monogram({ size = "md" }: { size?: "sm" | "md" }) {
  const s = size === "sm" ? "h-8 w-8 text-sm" : "h-11 w-11 text-lg";
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full border border-gold font-serif italic text-gold ${s}`}>P</span>
  );
}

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

  useEffect(() => { if (!busy && open) inputRef.current?.focus(); }, [busy, open]);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, busy, handoff, sent]);

  async function send(text?: string) {
    const q = (text ?? input).trim();
    if (!q || busy) return;
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setBusy(true);
    setSent(false);
    setHandoff(null);
    try {
      const res = await ask({ data: { slug, messages: next } });
      setMessages([...next, { role: "assistant", content: res.error ?? res.answer }]);
      if (!res.error && res.unanswered) setHandoff(q);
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
    if (res.ok) {
      setSent(true);
      setHandoff(null);
      track("contact", { location: "product_concierge", item_id: slug });
    }
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild><Button variant="ghost" className="group mt-10 flex h-auto w-full items-center gap-4 whitespace-normal border border-border bg-paper p-5 text-left transition-colors duration-500 hover:border-gold">
        <Monogram />
        <span className="min-w-0 flex-1">
          <span className="block eyebrow text-[0.6rem] text-gold">The PURETÉ Concierge</span>
          <span className="mt-1 block font-serif text-xl leading-tight">Questions about {name}?</span>
        </span>
        <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1} />
      </Button></SheetTrigger>

      <SheetContent onOpenAutoFocus={(event) => { event.preventDefault(); inputRef.current?.focus(); }} className="flex w-full flex-col p-0 sm:max-w-md">
            <SheetDescription className="sr-only">Ask questions about this product; unanswered questions can be sent to the owner.</SheetDescription>
            <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-border md:hidden" />
            <div className="flex items-center gap-4 border-b border-border px-6 py-5">
              <Monogram size="sm" />
              <div className="min-w-0 flex-1 pr-12">
                <p className="eyebrow text-[0.6rem] text-gold">The PURETÉ Concierge</p>
                <SheetTitle className="font-serif text-lg font-normal leading-snug">{name}</SheetTitle>
              </div>
            </div>

            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-6 py-8" aria-live="polite">
              {messages.length === 0 && (
                <div className="fade-up">
                  <p className="font-serif text-[1.7rem] leading-snug">Good day. How may we help you with {name}?</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    If we don't yet have an answer, we'll pass your question to the PURETÉ team for a personal reply.
                  </p>
                  <div className="mt-8 flex flex-col">
                    {suggestions.map((s) => (
                      <Button variant="ghost" key={s} onClick={() => void send(s)} className="flex h-auto min-h-11 items-center justify-between whitespace-normal border-t border-border py-4 text-left text-sm last:border-b hover:text-primary">
                        {s}
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1} />
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="ml-auto w-fit max-w-[85%] bg-primary px-4 py-3 text-sm leading-relaxed text-primary-foreground fade-up">{m.content}</div>
                ) : (
                  <div key={i} className="flex gap-3 fade-up">
                    <span className="mt-1.5 h-px w-4 shrink-0 bg-gold" />
                    <p className="font-serif text-[1.15rem] leading-relaxed">{m.content}</p>
                  </div>
                ),
              )}
              {busy && (
                <div className="flex items-center gap-1.5 pl-7">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-1 w-1 animate-pulse rounded-full bg-gold" style={{ animationDelay: `${i * 200}ms` }} />
                  ))}
                </div>
              )}
              {handoff && (
                <form onSubmit={sendHandoff} className="border border-border bg-paper p-5 fade-up">
                  <p className="eyebrow text-[0.6rem] text-gold">A personal reply</p>
                  <p className="mt-2 text-sm text-muted-foreground">Leave your email to send your question to the owner. Response times are not yet confirmed.</p>
                  <input aria-label="Email address for your question" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="mt-4 min-h-11 w-full border-b border-input bg-transparent py-2.5 text-base placeholder:text-muted-foreground outline-none focus:border-gold" />
                  <Button variant="luxury" size="luxury" className="mt-5 w-full py-3.5">Send to the team</Button>
                </form>
              )}
              {sent && <p className="text-center font-serif text-lg italic text-primary fade-up">Thank you. Your question has been sent to the owner.</p>}
              <div ref={endRef} />
            </div>

            <div className="border-t border-border px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
              <div className="flex items-end gap-2 border border-border bg-paper px-3 py-2 focus-within:border-gold">
                <textarea
                  aria-label="Your product question"
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(); } }}
                  placeholder="Write your question…"
                  className="max-h-28 flex-1 resize-none bg-transparent py-2 text-[16px] outline-none md:text-sm"
                />
                <Button aria-label="Send question" disabled={busy || !input.trim()} onClick={() => void send()} className="flex h-11 w-11 shrink-0 items-center justify-center bg-primary text-primary-foreground transition-opacity">
                  <ArrowUp className="h-4 w-4" strokeWidth={1.25} />
                </Button>
              </div>
            </div>
      </SheetContent>
    </Sheet>
  );
}
