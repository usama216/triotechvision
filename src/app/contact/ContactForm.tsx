"use client";

import { useActionState, useState } from "react";
import clsx from "clsx";
import { offer, alsoOffer } from "@/content/offer";
import { sendContact, type ContactState } from "./actions";

const initial: ContactState = { status: "idle" };

const field =
  "mt-2 block w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-[16px] text-paper placeholder:text-dim transition-colors outline-none focus:border-teal focus:bg-white/[0.05]";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const [started] = useState(() => Date.now());
  const err = state.fieldErrors ?? {};

  return (
    <form action={action} noValidate className="glass relative rounded-[var(--radius-card)] p-6 md:p-10">
      <input type="hidden" name="started" value={started} />
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="meta text-mute">Name *</span>
          <input name="name" autoComplete="name" required className={field} aria-invalid={!!err.name} aria-describedby={err.name ? "err-name" : undefined} />
          {err.name && <span id="err-name" className="mt-2 block text-[13px] text-signal">{err.name}</span>}
        </label>
        <label className="block">
          <span className="meta text-mute">Email *</span>
          <input name="email" type="email" autoComplete="email" required className={field} aria-invalid={!!err.email} aria-describedby={err.email ? "err-email" : undefined} />
          {err.email && <span id="err-email" className="mt-2 block text-[13px] text-signal">{err.email}</span>}
        </label>
        <label className="block">
          <span className="meta text-mute">Brand / website</span>
          <input name="brand" autoComplete="organization" placeholder="yourbrand.com or @handle" className={field} />
        </label>
        <label className="block">
          <span className="meta text-mute">Video type</span>
          <select name="videoType" defaultValue="" className={clsx(field, "appearance-none")}>
            <option value="" className="bg-panel">Choose a video type</option>
            {offer.map((g) => (
              <optgroup key={g.title} label={g.title} className="bg-panel">
                {g.items.map((i) => (
                  <option key={i.name} value={i.name} className="bg-panel">
                    {i.name}
                  </option>
                ))}
              </optgroup>
            ))}
            <optgroup label="Also" className="bg-panel">
              {alsoOffer.map((x) => (
                <option key={x} value={x} className="bg-panel">
                  {x}
                </option>
              ))}
            </optgroup>
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="meta text-mute">Raw footage link</span>
          <input name="footage" type="url" inputMode="url" placeholder="Google Drive, Dropbox or WeTransfer link" className={field} />
        </label>
        <label className="block md:col-span-2">
          <span className="meta text-mute">Monthly volume</span>
          <select name="volume" defaultValue="" className={clsx(field, "appearance-none")}>
            <option value="" className="bg-panel">How many videos per month?</option>
            {["Just the free sample for now", "1–4 videos", "5–15 videos", "16–40 videos", "40+ videos / retainer"].map((b) => (
              <option key={b} value={b} className="bg-panel">
                {b}
              </option>
            ))}
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="meta text-mute">Message</span>
          <textarea name="message" rows={4} placeholder="What's the video for? Any references or deadline?" className={clsx(field, "resize-y")} aria-invalid={!!err.message} aria-describedby={err.message ? "err-message" : undefined} />
          {err.message && <span id="err-message" className="mt-2 block text-[13px] text-signal">{err.message}</span>}
        </label>
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
          <label>
            Website <input name="company_website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className={clsx("text-[14px]", state.message ? "text-signal" : "text-dim")}>
          {state.message ?? "Average response time: 0–4 hours."}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center gap-3 rounded-full bg-teal px-7 text-[15px] font-semibold text-ink shadow-[0_10px_40px_-12px_rgba(43,179,168,0.7)] transition-colors hover:bg-teal-bright disabled:opacity-60"
        >
          {pending ? "Sending…" : "Get my free 15-second sample"}
        </button>
      </div>
    </form>
  );
}
