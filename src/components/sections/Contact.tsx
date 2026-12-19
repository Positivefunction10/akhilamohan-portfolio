import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CircleAlert, CircleCheck, Send } from "lucide-react";

import { Reveal } from "@/components/cosmos/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contacts } from "@/content/portfolio";
import { sendContactMessage } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";

import { Section } from "./Section";

const empty = { name: "", email: "", subject: "", message: "", website: "" };
type Field = "name" | "email" | "subject" | "message";

const fields: { name: Field; label: string; type: string; autoComplete?: string }[] = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text" },
];

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const send = useServerFn(sendContactMessage);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) setValues(empty);
    },
  });

  const sent = mutation.isSuccess && mutation.data.ok;
  const failed = mutation.isError || (mutation.isSuccess && !mutation.data.ok);

  const set = (name: keyof typeof empty, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (name !== "website" && errors[name]) {
      setErrors(({ [name]: _removed, ...others }) => others);
    }
    if (!mutation.isIdle && !mutation.isPending) mutation.reset();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  return (
    <Section id="contact" eyebrow="06 · Open channel" title="Let's Connect Across the Universe">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Reveal>
          <ul className="grid gap-4">
            {contacts.map(({ label, value, icon: Icon, url }) => {
              const body = (
                <>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <Icon className="size-5" strokeWidth={1.7} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                      {label}
                    </span>
                    <span className="block truncate font-semibold text-foreground">{value}</span>
                  </span>
                </>
              );
              const classes =
                "glass grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-4";
              return (
                <li key={label}>
                  {url ? (
                    <a
                      href={url}
                      {...(url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className={`${classes} card-hover`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={classes}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={onSubmit} noValidate className="glass grid gap-5 rounded-3xl p-6 sm:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.name} className={f.name === "subject" ? "grid gap-2 sm:col-span-2" : "grid gap-2"}>
                  <Label htmlFor={`contact-${f.name}`}>{f.label}</Label>
                  <Input
                    id={`contact-${f.name}`}
                    type={f.type}
                    autoComplete={f.autoComplete ?? "off"}
                    value={values[f.name]}
                    onChange={(e) => set(f.name, e.target.value)}
                    aria-invalid={errors[f.name] ? true : undefined}
                    aria-describedby={errors[f.name] ? `contact-${f.name}-error` : undefined}
                    className="h-11 bg-background/40"
                  />
                  {errors[f.name] && (
                    <p id={`contact-${f.name}-error`} className="text-sm text-destructive">
                      {errors[f.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                id="contact-message"
                rows={6}
                value={values.message}
                onChange={(e) => set("message", e.target.value)}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className="bg-background/40"
              />
              {errors.message && (
                <p id="contact-message-error" className="text-sm text-destructive">
                  {errors.message}
                </p>
              )}
            </div>
            {/* Hidden from people; bots that fill it are not emailed on. */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(e) => set("website", e.target.value)}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button type="submit" variant="cosmic" size="xl" disabled={mutation.isPending}>
                <Send />
                {mutation.isPending ? "Sending…" : "Send Message"}
              </Button>
              <div aria-live="polite" className="min-w-0 text-sm font-medium">
                {sent && (
                  <p className="flex items-center gap-2 text-cyan">
                    <CircleCheck className="size-5 shrink-0" />
                    Message sent — thank you for reaching out!
                  </p>
                )}
                {failed && (
                  <p className="flex items-center gap-2 text-destructive">
                    <CircleAlert className="size-5 shrink-0" />
                    Your message could not be sent. Please try again in a moment.
                  </p>
                )}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
