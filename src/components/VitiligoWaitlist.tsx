import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { joinVitiligoWaitlist } from "@/lib/vitiligo.functions";
import { VITILIGO_CONSENT_TEXT, vitiligoWaitlistSchema } from "@/lib/vitiligo";

export function VitiligoWaitlist() {
  const joinWaitlist = useServerFn(joinVitiligoWaitlist);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const parsed = vitiligoWaitlistSchema.safeParse({ email, consent, trap });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your signup details.");
      return;
    }
    setPending(true);
    try {
      const result = await joinWaitlist({ data: parsed.data });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setEmail("");
      setConsent(false);
      setJoined(true);
    } catch {
      setError("We couldn’t save your signup. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (joined) {
    return (
      <div role="status" className="border border-primary-foreground/30 px-6 py-8 text-center md:px-10">
        <span className="mx-auto grid h-11 w-11 place-items-center rounded-full border border-gold text-gold" aria-hidden="true">
          <Check size={20} strokeWidth={1.5} />
        </span>
        <h3 className="mt-5 text-3xl">You’re part of the journey.</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-primary-foreground/80">
          Thank you for joining. Your interest has been recorded.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="mt-8">
      <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="vitiligo-company">Company</label>
        <input
          id="vitiligo-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(event) => setTrap(event.target.value)}
        />
      </div>
      <label htmlFor="vitiligo-email" className="eyebrow text-gold">Email address</label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="vitiligo-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          maxLength={254}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          aria-describedby={error ? "vitiligo-form-error" : undefined}
          className="min-h-14 min-w-0 flex-1 border border-primary-foreground/35 bg-transparent px-4 text-base text-primary-foreground outline-none placeholder:text-primary-foreground/45 focus:border-gold"
        />
        <button type="submit" disabled={pending} className="btn-lux-light inline-flex min-h-14 gap-3 disabled:cursor-wait disabled:opacity-60">
          {pending ? "Joining…" : "Join the Waitlist"}
          {!pending && <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />}
        </button>
      </div>
      <div className="mt-5 flex items-start gap-3">
        <input
          id="vitiligo-consent"
          name="consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-1 h-5 w-5 shrink-0 accent-[var(--gold)]"
        />
        <label htmlFor="vitiligo-consent" className="text-sm leading-relaxed text-primary-foreground/80">
          {VITILIGO_CONSENT_TEXT}
        </label>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-primary-foreground/65">
        We ask only for your email and consent—never medical information. Read our{" "}
        <Link to="/privacy" className="text-primary-foreground underline decoration-gold underline-offset-4">Privacy Policy</Link>.
      </p>
      {error && <p id="vitiligo-form-error" role="alert" className="mt-4 text-sm text-primary-foreground">{error}</p>}
    </form>
  );
}
