"use server";

import { createClient } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { Resend } from "resend";
import { offerSchema, type OfferInput } from "@/lib/offer-schema";

export type SubmitResult = { ok: true } | { ok: false; error: "server" | "rateLimit" | "spam" | "invalid" };

// ponytail: in-memory rate limit per server instance (5 per 10 min per IP); move to Upstash/Supabase if abuse shows up.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function submitOffer(
  values: OfferInput,
  meta: { locale: string; sourcePage: string; website: string },
): Promise<SubmitResult> {
  // Honeypot: a hidden field people never see. Bots fill it in.
  if (meta.website) return { ok: false, error: "spam" };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return { ok: false, error: "rateLimit" };

  const parsed = offerSchema.safeParse(values);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const lead = { ...parsed.data, locale: meta.locale === "en" ? "en" : "nl", source_page: meta.sourcePage.slice(0, 200) };

  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, LEAD_ALERT_TO, LEAD_ALERT_FROM } = process.env;

  try {
    if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
      const db = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
      const { error } = await db.from("leads").insert(lead);
      if (error) throw error;
    } else {
      console.warn("[lead] Supabase not configured; lead not stored:", lead.email);
    }
  } catch (error) {
    console.error("[lead] insert failed", error);
    return { ok: false, error: "server" };
  }

  // The lead is safe in the database; a failed alert email must not fail the request.
  // Resend returns { error } instead of throwing, so both paths are logged. Quotes pasted into a
  // dashboard env value ("Name <a@b>") are stripped.
  if (!RESEND_API_KEY || !LEAD_ALERT_TO) {
    console.warn("[lead] alert email skipped: RESEND_API_KEY or LEAD_ALERT_TO missing");
  } else {
    try {
      const { error } = await new Resend(RESEND_API_KEY.trim()).emails.send({
        from: LEAD_ALERT_FROM?.trim().replace(/^"|"$/g, "") || "Huurbaken leads <onboarding@resend.dev>",
        to: LEAD_ALERT_TO.trim(),
        replyTo: lead.email,
        subject: `New lead: ${lead.property_type}, ${lead.postcode} ${lead.city} (${lead.units} units)`,
        text: Object.entries(lead)
          .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") || "-" : (v ?? "-")}`)
          .join("\n"),
      });
    } catch (error) {
      console.error("[lead] alert email failed", error);
    }
  }

  return { ok: true };
}
