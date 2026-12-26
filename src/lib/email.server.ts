import { SITE } from "@/data/seo";

export interface EnquiryEmailInput {
  name: string;
  phone: string;
  email?: string | null;
  service_type?: string | null;
  from_location?: string | null;
  to_location?: string | null;
  move_date?: string | null;
  message?: string | null;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

export async function sendEnquiryEmail(enquiry: EnquiryEmailInput): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[enquiry-email] RESEND_API_KEY is not set; no email sent for new enquiry");
    return false;
  }

  const to = process.env.ENQUIRY_TO_EMAIL || SITE.email;
  const from = process.env.RESEND_FROM_EMAIL || SITE.email;
  const subject = `New Zymar enquiry: ${enquiry.service_type || "Moving quote"} — ${enquiry.name}`;
  const lines = [
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Email: ${enquiry.email || "Not provided"}`,
    `Service: ${enquiry.service_type || "Not specified"}`,
    `From: ${enquiry.from_location || "Not specified"}`,
    `To: ${enquiry.to_location || "Not specified"}`,
    `Move date: ${enquiry.move_date || "Not specified"}`,
    `Message: ${enquiry.message || "—"}`,
  ];
  const text = lines.join("\n");
  const html = `<h2>New Zymar enquiry</h2><table cellpadding="6" cellspacing="0">${lines
    .map((line) => {
      const idx = line.indexOf(": ");
      const label = escapeHtml(line.slice(0, idx));
      const value = escapeHtml(line.slice(idx + 2));
      return `<tr><td><strong>${label}</strong></td><td>${value}</td></tr>`;
    })
    .join("")}</table>`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: enquiry.email ? [enquiry.email] : undefined,
      subject,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error(`[enquiry-email] Resend failed (${response.status}): ${detail}`);
    return false;
  }
  return true;
}
