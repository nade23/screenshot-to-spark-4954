import { pageURL } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { checkIsAdmin } from "@/lib/helper.functions";
import { getProduct } from "@/lib/products";

export const Route = createFileRoute("/inbox")({
  staticData: { sitemap: "exclude-subtree" },
  head: () => ({
    links: [{ rel: "canonical", href: pageURL("/inbox") }],
    meta: [
      { property: "og:url", content: pageURL("/inbox") },
      { title: "Private Inbox — PURETÉ" },
      { name: "description", content: "Private inbox for shopper questions and Vitiligo Care interest-list signups." },
      { property: "og:title", content: "Private Inbox — PURETÉ" },
      { property: "og:description", content: "Private inbox for shopper questions and Vitiligo Care interest-list signups." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Inbox,
});

type Q = { id: string; product_slug: string; question: string; email: string; answered: boolean; created_at: string };
type W = { id: string; email: string; consent: boolean; created_at: string };

function Inbox() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    return () => data.subscription.unsubscribe();
  }, []);
  if (!ready) return <div className="py-40" />;
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 md:py-28">
      <p className="eyebrow text-gold">Private</p>
      <h1 className="mt-4 text-5xl">Private inbox</h1>
      {session ? <Questions /> : <SignIn />}
    </section>
  );
}

function SignIn() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  async function go(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMsg(error.message);
    } else {
      const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/inbox` } });
      setMsg(error ? error.message : "Check your email to confirm your account, then sign in.");
    }
  }
  return (
    <form onSubmit={go} className="mt-10 max-w-sm space-y-4">
      <input aria-label="Email address" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-input bg-paper px-4 py-3 outline-none focus:border-gold" />
      <input aria-label="Password" type="password" required minLength={6} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-input bg-paper px-4 py-3 outline-none focus:border-gold" />
      <button className="btn-lux w-full">{mode === "in" ? "Sign in" : "Create account"}</button>
      <button type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="eyebrow link-lux text-muted-foreground">
        {mode === "in" ? "Create the owner account" : "I already have an account"}
      </button>
      {msg && <p className="text-sm text-muted-foreground">{msg}</p>}
    </form>
  );
}

function Questions() {
  const isAdminFn = useServerFn(checkIsAdmin);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [items, setItems] = useState<Q[]>([]);
  const [waitlist, setWaitlist] = useState<W[]>([]);

  async function load() {
    const [questionsResult, waitlistResult] = await Promise.all([
      supabase.from("shopper_questions").select("*").order("created_at", { ascending: false }).limit(200),
      supabase.from("vitiligo_waitlist").select("id, email, consent, created_at").order("created_at", { ascending: false }).limit(200),
    ]);
    if (!questionsResult.error && questionsResult.data) setItems(questionsResult.data);
    if (!waitlistResult.error && waitlistResult.data) setWaitlist(waitlistResult.data);
  }
  useEffect(() => {
    isAdminFn().then((r) => { setIsAdmin(r.isAdmin); if (r.isAdmin) void load(); }).catch(() => setIsAdmin(false));
  }, []);

  async function toggle(q: Q) {
    await supabase.from("shopper_questions").update({ answered: !q.answered }).eq("id", q.id);
    void load();
  }

  const signOut = <button onClick={() => supabase.auth.signOut()} className="mt-12 eyebrow link-lux text-muted-foreground">Sign out</button>;
  if (isAdmin === null) return null;
  if (!isAdmin) return <div className="mt-10"><p className="text-muted-foreground">This account doesn't have access to the inbox.</p>{signOut}</div>;

  return (
    <div className="mt-12">
      {items.length === 0 && <p className="text-muted-foreground">No questions yet.</p>}
      <ul className="divide-y divide-border border-y border-border">
        {items.map((q) => (
          <li key={q.id} className={`py-6 ${q.answered ? "opacity-50" : ""}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="eyebrow text-gold">{getProduct(q.product_slug)?.name ?? q.product_slug}</span>
              <span className="text-xs text-muted-foreground">{new Date(q.created_at).toLocaleString()}</span>
            </div>
            <p className="mt-3 font-serif text-xl">{q.question}</p>
            <div className="mt-3 flex flex-wrap items-center gap-6 text-sm">
              <a href={`mailto:${q.email}?subject=${encodeURIComponent("Your PURETÉ question")}`} className="link-lux">{q.email}</a>
              <button onClick={() => toggle(q)} className="eyebrow link-lux">{q.answered ? "Mark unanswered" : "Mark answered"}</button>
            </div>
          </li>
        ))}
      </ul>
      <section aria-labelledby="vitiligo-signups-heading" className="mt-16">
        <p className="eyebrow text-gold">Vitiligo Care</p>
        <h2 id="vitiligo-signups-heading" className="mt-3 text-4xl">Interest list</h2>
        <p className="mt-3 text-sm text-muted-foreground">Newest signups first. Consent is recorded with each email address.</p>
        {waitlist.length === 0 ? (
          <p className="mt-8 text-muted-foreground">No interest-list signups yet.</p>
        ) : (
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {waitlist.map((signup) => (
              <li key={signup.id} className="flex flex-wrap items-baseline justify-between gap-2 py-5">
                <a href={`mailto:${signup.email}`} className="link-lux break-all">{signup.email}</a>
                <span className="text-xs text-muted-foreground">{new Date(signup.created_at).toLocaleString()}</span>
                <span className="w-full text-xs text-muted-foreground">{signup.consent ? "Email consent recorded" : "No consent"}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
      {signOut}
    </div>
  );
}
