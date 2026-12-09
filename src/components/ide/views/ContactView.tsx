import { useState } from "react";
import { Check } from "lucide-react";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const fieldBase =
  "flex w-full items-start gap-3 rounded-lg border border-border bg-card px-4 py-3 font-mono text-sm focus-within:border-primary/60 transition-colors";
const inputBase = "w-full min-w-0 bg-transparent outline-none placeholder:text-muted-foreground/60";

export function ContactView() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const parsed = schema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      message: form.get("message"),
    });

    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }

    setErrors({});
    setFailed(false);

    form.append("access_key", "d1222c5c-8e6e-4cf3-8079-7b73df2fb943");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });
      const data = await response.json();

      if (data.success) {
        setSent(true);
        setTimeout(() => setSent(false), 3000);
        formEl.reset();
      } else {
        console.error("Error:", data.message);
        setFailed(true);
      }
    } catch (error) {
      console.error("Submission failed:", error);
      setFailed(true);
    }
  }

  return (
    <div className="px-6 sm:px-10 py-8 sm:py-10 max-w-2xl">
      <p className="font-mono text-xs text-muted-foreground mb-4">#!/bin/bash — contact.sh</p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold">Let’s build something.</h1>

      <form onSubmit={onSubmit} className="mt-8 space-y-3" noValidate>
        <label className={fieldBase}>
          <span className="font-semibold text-primary">$ name</span>
          <input name="name" maxLength={100} placeholder="your name" className={inputBase} />
        </label>
        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}

        <label className={fieldBase}>
          <span className="font-semibold text-primary">$ email</span>
          <input
            name="email"
            type="email"
            maxLength={255}
            placeholder="you@company.com"
            className={inputBase}
          />
        </label>
        {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}

        <label className={fieldBase}>
          <span className="font-semibold text-primary">$ message</span>
          <textarea
            name="message"
            rows={4}
            maxLength={1000}
            placeholder="tell me about the project"
            className={`${inputBase} resize-none`}
          />
        </label>
        {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-mono text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
        >
          {sent ? (
            <>
              <Check className="h-4 w-4" /> sent
            </>
          ) : (
            "./send --now"
          )}
        </button>
        {failed && (
          <p className="text-xs text-destructive">Something went wrong. Please email me instead.</p>
        )}
      </form>

      <p className="mt-6 text-sm text-muted-foreground">
        or email{" "}
        <a
          href="mailto:mohamedsamy42302@gmail.com"
          className="text-foreground underline decoration-primary underline-offset-4"
        >
          mohamedsamy42302@gmail.com
        </a>
      </p>
    </div>
  );
}
