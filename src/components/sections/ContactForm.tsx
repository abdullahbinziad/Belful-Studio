"use client";

import { useState, type FormEvent } from "react";
import type { Service } from "@/content/services";
import { whatsappLink } from "@/content/site";

const budgets = ["Not sure yet", "Under ৳50,000", "৳50,000 – ৳1,50,000", "৳1,50,000 – ৳5,00,000", "Above ৳5,00,000"];

/** No backend yet: the form composes a WhatsApp message with the brief. */
export function ContactForm({services}:{services:Service[]}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      "Hi Renoun Studio, I'd like a quote.",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Service: ${f.get("service")}`,
      f.get("date") ? `Date: ${f.get("date")}` : "",
      `Budget: ${f.get("budget")}`,
      f.get("message") ? `Details: ${f.get("message")}` : "",
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const field =
    "mt-2 block w-full rounded-xl border border-white/12 bg-smoke px-4 py-3.5 text-paper placeholder:text-paper/35 transition-colors focus:border-coral focus:outline-none";
  const label = "text-sm text-paper/70";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-3xl border border-white/8 bg-coal p-6 md:grid-cols-2 md:p-10">
      <label className={label}>
        Your name
        <input name="name" required autoComplete="name" className={field} placeholder="Full name" />
      </label>
      <label className={label}>
        Phone
        <input name="phone" required type="tel" autoComplete="tel" inputMode="tel" className={field} placeholder="01XXXXXXXXX" />
      </label>
      <label className={label}>
        Service
        <select name="service" required className={field} defaultValue="">
          <option value="" disabled>Choose a service</option>
          {services.map((s) => <option key={s.slug}>{s.name}</option>)}
          <option>Something else</option>
        </select>
      </label>
      <label className={label}>
        Event or shoot date
        <input name="date" type="date" className={`${field} [color-scheme:dark]`} />
      </label>
      <label className={`${label} md:col-span-2`}>
        Budget
        <select name="budget" className={field} defaultValue={budgets[0]}>
          {budgets.map((b) => <option key={b}>{b}</option>)}
        </select>
      </label>
      <label className={`${label} md:col-span-2`}>
        Project details
        <textarea name="message" rows={5} className={field} placeholder="What are you making, where, and for which platform?" />
      </label>
      <div className="flex flex-col gap-3 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <button type="submit" className="min-h-12 rounded-full bg-coral px-8 font-semibold text-ink transition-colors hover:bg-paper">
          Send brief on WhatsApp
        </button>
        <p role="status" className="text-sm text-paper/55">
          {sent ? "WhatsApp opened with your brief. Just press send." : "We usually reply the same day."}
        </p>
      </div>
    </form>
  );
}
