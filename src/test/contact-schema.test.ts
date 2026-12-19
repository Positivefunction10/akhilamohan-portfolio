import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact.schema";

const valid = {
  name: "Asha Verma",
  email: "asha@example.com",
  subject: "Hello there",
  message: "I enjoyed exploring your universe!",
};

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("requires name, subject and message", () => {
    for (const field of ["name", "subject", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [field]: "  " }).success).toBe(false);
    }
  });
});
