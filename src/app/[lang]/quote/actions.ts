"use server";

export type QuoteState = { status: "idle" | "success" | "error" };

const clean = (v: FormDataEntryValue | null, max = 2000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  // Honeypot: real users never fill this hidden field.
  if (clean(formData.get("website"))) return { status: "success" };

  const data = {
    name: clean(formData.get("name"), 120),
    email: clean(formData.get("email"), 200),
    phone: clean(formData.get("phone"), 60),
    company: clean(formData.get("company"), 160),
    country: clean(formData.get("country"), 80),
    interest: clean(formData.get("interest"), 400),
    size: clean(formData.get("size"), 40),
    message: clean(formData.get("message"), 4000),
  };

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
  if (!data.name || !emailOk || !data.company || !data.message) {
    return { status: "error" };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;

  if (!apiKey || !to) {
    // Not configured yet: log so nothing is silently lost during development.
    console.log("[quote request]", data);
    return { status: "success" };
  }

  const text = Object.entries(data)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.QUOTE_FROM_EMAIL ?? "onboarding@resend.dev",
        to: [to],
        reply_to: data.email,
        subject: `New quote request from ${data.company}`,
        text,
      }),
    });
    return { status: res.ok ? "success" : "error" };
  } catch {
    return { status: "error" };
  }
}
