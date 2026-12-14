import { describe, expect, it } from "vitest";
import { VITILIGO_CONSENT_TEXT, vitiligoWaitlistSchema } from "@/lib/vitiligo";

describe("Vitiligo Care interest list", () => {
  it("requires explicit email consent", () => {
    const result = vitiligoWaitlistSchema.safeParse({ email: "person@example.com", consent: false, trap: "" });
    expect(result.success).toBe(false);
  });

  it("normalizes a consented email for duplicate-safe storage", () => {
    const result = vitiligoWaitlistSchema.parse({ email: "  Person@Example.COM ", consent: true, trap: "" });
    expect(result.email).toBe("person@example.com");
    expect(result.consent).toBe(true);
  });

  it("rejects unexpected fields so medical information cannot be submitted", () => {
    const result = vitiligoWaitlistSchema.safeParse({
      email: "person@example.com",
      consent: true,
      trap: "",
      diagnosis: "unexpected health data",
    });
    expect(result.success).toBe(false);
  });

  it("records consent for product-availability emails and a withdrawal path", () => {
    expect(VITILIGO_CONSENT_TEXT).toContain("future product availability");
    expect(VITILIGO_CONSENT_TEXT).toContain("withdraw my consent");
    expect(VITILIGO_CONSENT_TEXT).toContain("support@pureteskin.com");
  });
});
