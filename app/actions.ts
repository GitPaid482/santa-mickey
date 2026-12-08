"use server";

import { bookingFields, fieldLimits, type BookingField, type BookingState } from "@/lib/booking";
import { bookingMailConfigured, sendBookingMail } from "@/lib/bookingMail";
import { eventTypes } from "@/lib/site";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const datePattern = /^(\d{4})-(\d{2})-(\d{2})$/;
const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;
const controlChars = /\p{Cc}+/gu;

// The hidden field real visitors never see. Must match the input in BookingForm.
const honeypotField = "website";

const twelveHours = 12 * 60 * 60 * 1000;

// The server may run in a different timezone than the visitor (often UTC), so
// "today" is taken as the earliest date it can still be anywhere on Earth.
// That way a visitor's own today is never turned away as a past date.
const earliestTodayIso = (): string => new Date(Date.now() - twelveHours).toISOString().slice(0, 10);

// Guards against a typo in the year. Matches the `max` on the date input.
const latestDateIso = (): string => `${new Date().getUTCFullYear() + 2}-12-31`;

const isRealDate = (iso: string): boolean => {
  const match = datePattern.exec(iso);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
};

// One-line fields: no line breaks or control characters, single spaces only.
const cleanLine = (raw: string): string => raw.replace(controlChars, " ").replace(/\s+/g, " ").trim();

// The notes box keeps its line breaks but nothing else unusual.
const cleanText = (raw: string): string =>
  raw
    .split(/\r\n|\r|\n/)
    .map((line) => line.replace(controlChars, " ").trimEnd())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

export async function requestBooking(
  _prev: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const values: Partial<Record<BookingField, string>> = {};
  for (const field of bookingFields) {
    const raw = formData.get(field);
    const text = typeof raw === "string" ? raw : "";
    const cleaned = field === "notes" ? cleanText(text) : cleanLine(text);
    values[field] = cleaned.slice(0, fieldLimits[field]).trim();
  }

  // Bots fill every box, including the hidden one. Tell them it worked and drop it.
  const trap = formData.get(honeypotField);
  if (typeof trap === "string" && trap.trim() !== "") {
    return { status: "sent", errors: {}, values };
  }

  // The start time is optional, so anything that isn't a real time is just dropped.
  if (values.time && !timePattern.test(values.time)) values.time = "";

  const errors: Partial<Record<BookingField, string>> = {};

  if (!values.name) errors.name = "Add your name so Santa knows who to call.";

  if (!values.email) errors.email = "Add an email address.";
  else if (!emailPattern.test(values.email))
    errors.email = "That email doesn't look right. Check for a typo.";

  const phoneDigits = (values.phone ?? "").replace(/\D/g, "").length;
  if (!values.phone) errors.phone = "Add a phone number for day-of questions.";
  else if (phoneDigits < 10) errors.phone = "Enter a 10-digit phone number.";
  else if (phoneDigits > 15) errors.phone = "That phone number looks too long. Check for a typo.";

  if (!values.eventType || !(eventTypes as readonly string[]).includes(values.eventType))
    errors.eventType = "Pick the kind of visit.";

  if (!values.date || !isRealDate(values.date)) errors.date = "Pick a date.";
  else if (values.date < earliestTodayIso()) errors.date = "Pick a date that hasn't passed.";
  else if (values.date > latestDateIso())
    errors.date = "That date is a long way off. Check the year.";

  if (!values.location) errors.location = "Add the city or address of the visit.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  // On this computer, with no email set up, the request is just printed so the form can be tried out.
  if (!bookingMailConfigured() && process.env.NODE_ENV !== "production") {
    console.log("Booking request (email isn't set up, see lib/bookingMail.ts)", values);
    return { status: "sent", errors: {}, values };
  }

  // Never tell someone their request was sent when it wasn't. The form shows
  // "That didn't go through" with the phone number for an error with no field errors.
  if (!bookingMailConfigured()) {
    console.error("Booking request not delivered: email isn't set up (see lib/bookingMail.ts).");
    return { status: "error", errors: {}, values };
  }

  try {
    await sendBookingMail(values);
  } catch (error) {
    console.error("Booking request not delivered", error);
    return { status: "error", errors: {}, values };
  }

  return { status: "sent", errors: {}, values };
}
