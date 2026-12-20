"use server";

import { randomUUID } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { sendMetaEvent } from "@/lib/meta-capi";
import { absoluteUrl, site } from "@/lib/site";

export type ContactState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

async function deliver(lead: Record<string, string>) {
  const rows = Object.entries(lead).filter(([, v]) => v);

  // 1) Email via Resend (preferred)
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (key && to) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`,
        to: to.split(",").map((x) => x.trim()),
        reply_to: lead.email,
        subject: `New free-sample request — ${lead.name}${lead.videoType ? ` (${lead.videoType})` : ""}`,
        html: `<h2>New lead from ${esc(site.url)}</h2><table cellpadding="6">${rows
          .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
          .join("")}</table>`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return;
  }

  // 2) Any webhook (Formspree, Make, Zapier, Slack…)
  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook ${res.status}`);
    return;
  }

  throw new Error("NOT_CONFIGURED");
}

export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  // spam protection: honeypot + minimum fill time
  if (clip(form.get("company_website"), 200)) redirect("/thank-you");
  const started = Number(form.get("started") ?? 0);
  if (started && Date.now() - started < 2500) redirect("/thank-you");

  const lead = {
    name: clip(form.get("name"), 120),
    email: clip(form.get("email"), 200),
    brand: clip(form.get("brand"), 300),
    videoType: clip(form.get("videoType"), 120),
    footage: clip(form.get("footage"), 600),
    volume: clip(form.get("volume"), 60),
    message: clip(form.get("message"), 4000),
    source: "website /contact",
    submitted: new Date().toISOString(),
  };

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (lead.name.length < 2) fieldErrors.name = "Tell us your name.";
  if (!EMAIL_RE.test(lead.email)) fieldErrors.email = "Enter a valid email so we can reply.";
  if (lead.message.length < 5 && !lead.footage) fieldErrors.message = "Add a short note or a footage link.";
  if (Object.keys(fieldErrors).length) return { status: "error", fieldErrors };

  try {
    await deliver(lead);
  } catch (err) {
    console.error("[contact]", err);
    return {
      status: "error",
      message:
        err instanceof Error && err.message === "NOT_CONFIGURED"
          ? `Our form is being set up — please email ${site.email}.`
          : `Something went wrong. Please email ${site.email} instead.`,
    };
  }

  // server-side conversion (deduplicated with the Pixel on /thank-you via eventId)
  const eventId = randomUUID();
  const h = await headers();
  const c = await cookies();
  await sendMetaEvent({
    eventName: "Lead",
    eventId,
    sourceUrl: absoluteUrl("/contact"),
    email: lead.email,
    ip: h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? h.get("x-real-ip"),
    userAgent: h.get("user-agent"),
    fbp: c.get("_fbp")?.value,
    fbc: c.get("_fbc")?.value,
  });

  redirect(`/thank-you?eid=${eventId}`);
}
