import { createServerFn } from "@tanstack/react-start";
import { VITILIGO_CONSENT_TEXT, vitiligoWaitlistSchema } from "./vitiligo";

export type VitiligoWaitlistResult = { ok: true } | { ok: false; error: string };

export const joinVitiligoWaitlist = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => vitiligoWaitlistSchema.parse(input))
  .handler(async ({ data }): Promise<VitiligoWaitlistResult> => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("vitiligo_waitlist").insert({
      id,
      email: data.email,
      consent: data.consent,
      consent_text: VITILIGO_CONSENT_TEXT,
    });

    // A repeat signup is already on the interest list; do not reveal or duplicate it.
    if (error?.code === "23505") return { ok: true };
    if (error) {
      console.error("Vitiligo waitlist insert failed", error.code);
      return { ok: false, error: "We couldn’t save your signup. Please try again." };
    }

    // A filled hidden field indicates an automated submission: keep it, but never email for it.
    if (data.trap) return { ok: true };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New Vitiligo Care interest-list signup",
        text: `A visitor joined the Vitiligo Care interest list.\n\nEmail: ${data.email}\nConsent: ${VITILIGO_CONSENT_TEXT}`,
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `vitiligo-waitlist-${id}` },
    );

    return { ok: true };
  });
