"use client";

import Link from "next/link";
import { useState } from "react";
import { submitForm, type SubmitState } from "@/lib/submit";
import { FormError, Honeypot } from "./FormStatus";

// Launch list: one email when the Pourik store opens.
export default function NotifyForm() {
  const [state, setState] = useState<SubmitState>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (String(f.get("_honey") ?? "")) return;
    setState("sending");
    const ok = await submitForm("Pourik store launch list", {
      email: String(f.get("email") ?? "").trim(),
      Consent: "Agreed to one email from Pourik when the store opens.",
    });
    setState(ok ? "sent" : "error");
  }

  if (state === "sent") {
    return (
      <p role="status" className="rounded-2xl border border-white/15 p-6 text-white/80">
        Thanks. We&apos;ll email you once when the store opens.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <Honeypot />
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="notify-email" className="sr-only">Email</label>
        <input
          id="notify-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="min-h-12 w-full rounded-full border border-white/20 bg-white/5 px-4 text-base text-white outline-none placeholder:text-white/50 focus:border-brand"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="min-h-12 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Notify me"}
        </button>
      </div>
      <label className="flex items-start gap-2 text-xs text-white/70">
        <input type="checkbox" required className="mt-0.5 accent-[var(--brand)]" />
        <span>
          I agree to one email from Pourik when the store opens. See our{" "}
          <Link href="/privacy" className="text-brand underline">Privacy Policy</Link>.
        </span>
      </label>
      <FormError state={state} />
    </form>
  );
}
