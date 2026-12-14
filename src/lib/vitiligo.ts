import { z } from "zod";

export const VITILIGO_CONSENT_TEXT =
  "I agree to receive PURETÉ emails about Vitiligo Care and future product availability. I can withdraw my consent by contacting support@pureteskin.com.";

export const vitiligoWaitlistSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(254),
    consent: z.literal(true, { errorMap: () => ({ message: "Please agree to receive email updates." }) }),
    trap: z.string().max(100).optional().default(""),
  })
  .strict();

export type VitiligoWaitlistInput = z.infer<typeof vitiligoWaitlistSchema>;
