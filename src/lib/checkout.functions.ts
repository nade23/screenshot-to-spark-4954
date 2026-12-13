import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { canAddToBag, getProduct } from "./products";

const cart = z.array(z.object({
  slug: z.string().min(1).max(120),
  qty: z.number().int().min(1).max(99),
}).strict()).min(1).max(50);

export const startTestCheckout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => cart.parse(input))
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId, _role: "admin",
    });
    if (admin !== true) throw new Error("Admin required");
    const key = process.env["STRIPE_SECRET_KEY"]?.trim();
    if (!key?.startsWith("sk_test_")) return { error: "A Stripe test secret key is required." };
    const form = new URLSearchParams({
      mode: "payment",
      success_url: "https://pureteskin.com/?checkoutTest=returned",
      cancel_url: "https://pureteskin.com/?checkoutTest=cancelled",
      "shipping_address_collection[allowed_countries][0]": "US",
      "metadata[purpose]": "admin_test",
    });
    data.forEach(({ slug, qty }, i) => {
      const product = getProduct(slug);
      if (!canAddToBag(product) || !product.price || !/^\$\d+\.\d{2}$/.test(product.price)) {
        throw new Error("Invalid item");
      }
      const row = `line_items[${i}]`;
      form.set(row + "[quantity]", String(qty));
      form.set(row + "[price_data][currency]", "usd");
      form.set(row + "[price_data][unit_amount]", product.price.slice(1).replace(".", ""));
      form.set(row + "[price_data][product_data][name]", product.name);
    });
    const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST", headers: { Authorization: "Bearer " + key }, body: form,
    });
    const session = await response.json() as { livemode?: boolean; url?: string };
    if (!response.ok || session.livemode !== false || !session.url?.startsWith("https://checkout.stripe.com/")) {
      return { error: "Stripe test checkout unavailable. Check the test API logs." };
    }
    return { url: session.url };
  });
