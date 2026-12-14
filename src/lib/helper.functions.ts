import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { generateResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { getProduct, PENDING } from "./products";

const askSchema = z.object({
  slug: z.string().min(1).max(100),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(2000) }))
    .min(1)
    .max(30),
});

export type HelperReply = { answer: string; unanswered: boolean; error?: string };

export const askProductHelper = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => askSchema.parse(input))
  .handler(async ({ data }): Promise<HelperReply> => {
    const p = getProduct(data.slug);
    if (!p) return { answer: "", unanswered: false, error: "Product not found." };

    const facts = [
      `Name: ${p.name}`,
      `Category: ${p.category}`,
      `Tagline: ${p.tagline}`,
      `Size: ${p.size ?? "unknown"}`,
      `Price: ${p.price ?? "unknown"}`,
      `Description: ${p.description ?? "unknown"}`,
      `Ingredients: ${p.ingredients ?? "unknown"}`,
      `Directions: ${p.directions ?? "unknown"}`,
      `Warnings and care: ${p.disclaimer ?? "unknown"}`,
      `Availability: ${p.available ? "available" : "unavailable"}`,
    ].join("\n");

    const instructions = `You are the product helper for PURETÉ, a luxury skincare house. Reply in a calm, warm, concise tone (2-4 sentences).
Answer ONLY using the product facts below. Never invent ingredients, prices, sizes, results, or medical/clinical claims. Never give medical advice.
If the facts do not answer the question (or a value is "unknown"), say kindly that you'll pass the question to the PURETÉ team.
Return strict JSON only: {"answer": string, "unanswered": boolean}. Set unanswered true when the facts could not answer the question.

PRODUCT FACTS:
${facts}`;

    try {
      const res = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions,
        input: data.messages.map((m) => ({ role: m.role, content: m.content })),
      });
      const text = extractText(res);
      const match = text.match(/\{[\s\S]*\}/);
      const parsed = match ? (JSON.parse(match[0]) as { answer?: unknown; unanswered?: unknown }) : null;
      if (parsed && typeof parsed.answer === "string") {
        return { answer: parsed.answer, unanswered: parsed.unanswered === true };
      }
      return { answer: text || "I'll pass your question to our team.", unanswered: !text };
    } catch (e) {
      console.error("helper error", e instanceof GatewayError ? e.code : e);
      return { answer: "", unanswered: false, error: "The helper is unavailable right now. Please try again shortly." };
    }
  });

function extractText(res: unknown): string {
  const out = (res as { output?: unknown[] }).output ?? [];
  const parts: string[] = [];
  for (const item of out) {
    const content = (item as { content?: unknown[] }).content ?? [];
    for (const c of content) {
      const cc = c as { type?: string; text?: string };
      if (cc.type === "output_text" && cc.text) parts.push(cc.text);
    }
  }
  return parts.join("").trim();
}

const questionSchema = z.object({
  slug: z.string().min(1).max(100),
  question: z.string().trim().min(1).max(2000),
  email: z.string().trim().email().max(255),
});

export const submitShopperQuestion = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => questionSchema.parse(input))
  .handler(async ({ data }) => {
    if (!getProduct(data.slug)) return { ok: false };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("shopper_questions")
      .insert({ product_slug: data.slug, question: data.question, email: data.email });
    if (error) {
      console.error(error);
      return { ok: false };
    }
    return { ok: true };
  });

export const checkIsAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    return { isAdmin: data === true };
  });

export { PENDING };
