import { describe, expect, it } from "vitest";

import { privacySections } from "@/routes/privacy";
import { termsSections } from "@/routes/terms";

const analytics = privacySections.find((section) =>
  section.t.toLowerCase().includes("analytics"),
);

describe("Privacy policy analytics disclosure", () => {
  it("names Google Analytics and states that no advertising tracking is used", () => {
    expect(analytics).toBeDefined();
    expect(analytics?.d).toContain("Google Analytics");
    expect(analytics?.d.toLowerCase()).toContain("no advertising tracking");
  });

  it("keeps policy checkout wording provider-neutral", () => {
    for (const section of [...privacySections, ...termsSections]) {
      expect(section.d).not.toContain("Shopify");
    }
  });
});
