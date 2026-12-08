import "server-only";

import type { BookingField } from "@/lib/booking";

/*
 * Sends each booking request by email as Olivia, through Outlook (Microsoft Graph),
 * the same way the other Earls Ventures sites do.
 * Set these where the site is hosted (Vercel > Settings > Environment Variables),
 * or in a `.env.local` file to try it on this computer:
 *
 *   OLIVIA_GRAPH_TENANT_ID      from Olivia-Mail-credentials.txt
 *   OLIVIA_GRAPH_CLIENT_ID      from Olivia-Mail-credentials.txt
 *   OLIVIA_GRAPH_CLIENT_SECRET  from Olivia-Mail-credentials.txt
 *   MAIL_SENDER                 the mailbox the emails are sent from
 *   BOOKING_TO                  who gets the requests, separated by commas
 *
 * With MAIL_TEST=log on this computer nothing is sent. The email is printed instead.
 */

type BookingValues = Partial<Record<BookingField, string>>;

const recipients = (): string[] =>
  (process.env.BOOKING_TO ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

const testMode = (): boolean => process.env.MAIL_TEST === "log" && !process.env.VERCEL;

export const bookingMailConfigured = (): boolean =>
  recipients().length > 0 &&
  (testMode() ||
    Boolean(
      process.env.OLIVIA_GRAPH_TENANT_ID &&
        process.env.OLIVIA_GRAPH_CLIENT_ID &&
        process.env.OLIVIA_GRAPH_CLIENT_SECRET &&
        process.env.MAIL_SENDER,
    ));

const escapeHtml = (text: string): string =>
  text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const formatDate = (iso: string): string => {
  const date = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
};

const formatTime = (time: string): string => {
  const match = /^(\d{2}):(\d{2})$/.exec(time);
  if (!match) return "";
  const hour = Number(match[1]);
  return `${hour % 12 || 12}:${match[2]} ${hour < 12 ? "AM" : "PM"}`;
};

const buildRows = (values: BookingValues): Array<[label: string, value: string]> => {
  const rows: Array<[string, string]> = [
    ["Name", values.name ?? ""],
    ["Email", values.email ?? ""],
    ["Phone", values.phone ?? ""],
    ["Kind of visit", values.eventType ?? ""],
    ["Date", formatDate(values.date ?? "")],
    ["Start time", formatTime(values.time ?? "")],
    ["City or address", values.location ?? ""],
    ["Kids or guests", values.guests ?? ""],
    ["Anything Santa should know", values.notes ?? ""],
  ];
  return rows.filter(([, value]) => value !== "");
};

const TIMEOUT_MS = 10_000;

const getGraphToken = async (): Promise<string> => {
  const response = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(process.env.OLIVIA_GRAPH_TENANT_ID ?? "")}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: process.env.OLIVIA_GRAPH_CLIENT_ID ?? "",
        client_secret: process.env.OLIVIA_GRAPH_CLIENT_SECRET ?? "",
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }).toString(),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  );
  if (!response.ok) throw new Error(`Microsoft sign-in failed (${response.status})`);
  const data: unknown = await response.json();
  const token = typeof data === "object" && data !== null ? (data as { access_token?: unknown }).access_token : undefined;
  if (typeof token !== "string" || !token) throw new Error("Microsoft sign-in gave no access token");
  return token;
};

export async function sendBookingMail(values: BookingValues): Promise<void> {
  const rows = buildRows(values);
  const subject = `Santa request: ${values.name ?? "someone"}, ${formatDate(values.date ?? "")}`;
  const intro = "A new visit request came in from the Santa Mickey website.";
  const outro = "Reply to this email to write back to them. Nothing is booked until Santa reaches out.";

  const text = [intro, "", ...rows.map(([label, value]) => `${label}: ${value}`), "", outro].join("\n");

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 16px 8px 0;vertical-align:top;color:#14463a;font-weight:bold;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:8px 0;vertical-align:top;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#26211f"><h1 style="margin:0 0 8px;font-size:22px;color:#a3162a">New Santa visit request</h1><p style="margin:0 0 16px">${escapeHtml(intro)}</p><table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${htmlRows}</table><p style="margin:16px 0 0;color:#5b524e">${escapeHtml(outro)}</p></div>`;

  const to = recipients();

  if (testMode()) {
    console.log(`[test email] to ${to.join(", ")}: ${subject}
${text}`);
    return;
  }

  const sender = process.env.MAIL_SENDER ?? "";
  const token = await getGraphToken();
  const response = await fetch(
    `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(sender)}/sendMail`,
    {
      method: "POST",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({
        message: {
          subject: subject.replace(/s+/g, " ").trim().slice(0, 255),
          body: { contentType: "HTML", content: html },
          toRecipients: to.map((address) => ({ emailAddress: { address } })),
          // Hitting Reply writes straight back to the person who asked.
          ...(values.email
            ? { replyTo: [{ emailAddress: { name: values.name ?? "", address: values.email } }] }
            : {}),
        },
        saveToSentItems: true,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  );
  if (response.status !== 202) throw new Error(`Outlook did not accept the email (${response.status})`);
}
