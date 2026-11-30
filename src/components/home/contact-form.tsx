"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CHAPTER } from "@/constants/home";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name"),
  email: z.email("Enter an email address we can reply to"),
  message: z.string().trim().min(1, "Write a message"),
});

type Field = keyof z.infer<typeof schema>;
type Errors = Partial<Record<Field, string>>;

/** Keep the field controls transparent so the outlined fieldset frames them. */
const FIELD =
  "h-12 w-full rounded-none border-0 bg-transparent px-0 py-2 text-[16px] text-ink shadow-none outline-none placeholder:text-ink/45 focus-visible:border-0 focus-visible:ring-0 aria-invalid:border-0 aria-invalid:ring-0 md:text-[18px] dark:bg-transparent";

/**
 * Writes the message into the visitor's email app, addressed to the chapter.
 * There's no server inbox yet, so nothing is stored here.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as Field;
        next[field] ??= issue.message;
      }
      setErrors(next);
      setOpened(false);
      return;
    }
    setErrors({});
    const { name, email, message } = parsed.data;
    const subject = `Hello from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${CHAPTER.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const clear = (field: Field) => () => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-8">
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
        <FieldWrap id="contact-name" label="Name" error={errors.name}>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            onChange={clear("name")}
            className={FIELD}
          />
        </FieldWrap>
        <FieldWrap id="contact-email" label="Email" error={errors.email}>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            onChange={clear("email")}
            className={FIELD}
          />
        </FieldWrap>
      </div>
      <FieldWrap id="contact-message" label="Message" error={errors.message}>
        <Textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Ask about membership, an event, or working with us"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          onChange={clear("message")}
          className={cn(FIELD, "h-auto min-h-32 resize-none py-3")}
        />
      </FieldWrap>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[38ch] text-[14px] leading-[1.5] text-ink/62" aria-live="polite">
          {opened
            ? `Your email app should open with the message ready. If it didn't, write to ${CHAPTER.email}.`
            : "This opens your email app with your message ready to send."}
        </p>
        <button
          type="submit"
          className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-7 font-display text-[16px] text-white transition-colors hover:bg-pop-blue"
        >
          Send via email
        </button>
      </div>
    </form>
  );
}

function FieldWrap({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <fieldset
      className={cn(
        "group min-w-0 rounded-lg border bg-white/25 px-5 transition-colors focus-within:border-electric focus-within:ring-2 focus-within:ring-electric/15",
        error ? "border-alert" : "border-ink/25",
      )}
    >
      <legend className="px-1.5">
        <Label
          htmlFor={id}
          className="text-[14px] font-medium text-ink/72 transition-colors group-focus-within:text-electric"
        >
          {label}
        </Label>
      </legend>
      {children}
      {error ? (
        <p id={`${id}-error`} className="pb-2 text-[13px] text-alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
