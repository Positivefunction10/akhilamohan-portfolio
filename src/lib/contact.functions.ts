import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact.schema";

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, subject, message, website } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_messages")
      .insert({ id, name, email, subject, message });
    if (error) {
      console.error("contact message not saved", error.message);
      return { ok: false as const };
    }
    if (website) return { ok: true as const }; // a bot: stored, not emailed

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New message from your portfolio",
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    return { ok: true as const };
  });
