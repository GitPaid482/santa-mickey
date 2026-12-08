"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type MouseEvent,
} from "react";
import { requestBooking } from "@/app/actions";
import { Field, singleLineClasses, textareaClasses } from "@/components/Field";
import {
  bookingFields,
  fieldLimits,
  initialBookingState,
  type BookingField,
  type BookingState,
} from "@/lib/booking";
import { eventTypes, site } from "@/lib/site";

const fieldLabels: Record<BookingField, string> = {
  name: "Your name",
  email: "Email",
  phone: "Phone",
  eventType: "Kind of visit",
  date: "Date",
  time: "Start time",
  location: "City or address",
  guests: "How many kids or guests",
  notes: "Anything Santa should know",
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

// "2026-12-20" becomes "Sunday, December 20, 2026". The parts are read by hand
// because new Date("2026-12-20") means midnight UTC, which is the day before
// in every US timezone.
const formatDate = (iso: string): string => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return dateFormatter.format(date);
};

// "14:30" becomes "2:30 PM".
const formatTime = (value: string): string => {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return "";
  const hours = Number(match[1]);
  return `${hours % 12 || 12}:${match[2]} ${hours < 12 ? "AM" : "PM"}`;
};

// Today in the visitor's own timezone. It is only read in the browser (the
// server snapshot is empty), so the server and first client render always match.
const subscribeToNothing = () => () => {};
const getLocalToday = (): string => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};
const getServerToday = (): string => "";

// If the request never reaches the server (no signal, server down), keep what
// was typed and say so, instead of letting the whole page fall over.
const sendBooking = async (prev: BookingState, formData: FormData): Promise<BookingState> => {
  try {
    return await requestBooking(prev, formData);
  } catch {
    const values: Partial<Record<BookingField, string>> = {};
    for (const field of bookingFields) {
      const raw = formData.get(field);
      values[field] = typeof raw === "string" ? raw : "";
    }
    return { status: "error", errors: {}, values };
  }
};

export function BookingForm() {
  const [state, formAction, pending] = useActionState(sendBooking, initialBookingState);
  // The "sent" result the visitor has moved on from by asking to send another.
  const [dismissed, setDismissed] = useState<BookingState | null>(null);
  const today = useSyncExternalStore(subscribeToNothing, getLocalToday, getServerToday);

  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const submitting = useRef(false);

  // After every answer from the server, move focus to the result so keyboard
  // and screen reader users land on it.
  useEffect(() => {
    submitting.current = false;
    if (state.status === "error") summaryRef.current?.focus();
    if (state.status === "sent") sentRef.current?.focus();
  }, [state]);

  useEffect(() => {
    if (dismissed) formRef.current?.querySelector<HTMLElement>("input:not([tabindex='-1'])")?.focus();
  }, [dismissed]);

  if (state.status === "sent" && state !== dismissed) {
    const { name, email, eventType, date, time, location } = state.values;
    const startTime = formatTime(time ?? "");

    return (
      <div
        ref={sentRef}
        role="status"
        tabIndex={-1}
        className="self-start rounded-xl border-2 border-pine bg-white p-6 focus-visible:outline-none! sm:p-10"
      >
        <h3 className="font-display text-3xl text-pine">Request sent</h3>
        <p className="mt-4 text-lg leading-relaxed">
          Thank you, {name}. Santa has your request and will reply to{" "}
          <span className="font-semibold break-words">{email}</span> to confirm the details. Your
          booking isn&apos;t confirmed until he reaches out to you.
        </p>
        <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t-2 border-ink/10 pt-6 text-lg">
          <dt className="font-semibold">When</dt>
          <dd>
            {formatDate(date ?? "")}
            {startTime && (
              <>
                {" "}
                at <span className="whitespace-nowrap">{startTime}</span>
              </>
            )}
          </dd>
          <dt className="font-semibold">Visit</dt>
          <dd>{eventType}</dd>
          <dt className="font-semibold">Where</dt>
          <dd className="break-words">{location}</dd>
        </dl>
        <button
          type="button"
          onClick={() => setDismissed(state)}
          className="mt-8 min-h-12 rounded-md border-2 border-ink/40 px-6 py-2 text-lg font-semibold hover:border-ink"
        >
          Send another request
        </button>
      </div>
    );
  }

  // After "Send another request" the form starts clean but keeps the contact details.
  const startedOver = state.status === "sent";
  const values = startedOver
    ? { name: state.values.name, email: state.values.email, phone: state.values.phone }
    : state.values;
  const errors = startedOver ? {} : state.errors;
  const errorFields = bookingFields.filter((field) => errors[field]);
  const failedToSend = state.status === "error" && errorFields.length === 0;

  const fieldProps = (name: BookingField) => ({
    id: name,
    name,
    defaultValue: values[name] ?? "",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  // Blocks a second send while the first is still on its way. The button stays
  // focusable (not `disabled`) so keyboard focus isn't lost while waiting.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (pending || submitting.current) {
      event.preventDefault();
      return;
    }
    submitting.current = true;
  };

  const jumpToField = (event: MouseEvent<HTMLAnchorElement>, field: BookingField) => {
    event.preventDefault();
    document.getElementById(field)?.focus();
  };

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-6 sm:grid-cols-2"
    >
      {state.status === "error" && !startedOver && (
        <div
          ref={summaryRef}
          role="alert"
          tabIndex={-1}
          className="rounded-lg bg-velvet px-5 py-4 text-lg text-white focus-visible:outline-none! sm:col-span-2"
        >
          {failedToSend ? (
            <p className="font-semibold">
              That didn&apos;t go through. Check your connection and try again
              {site.email ? `, or email ${site.email}` : ""}.
            </p>
          ) : (
            <>
              <p className="font-semibold">
                {errorFields.length === 1
                  ? "One thing needs fixing"
                  : `${errorFields.length} things need fixing`}{" "}
                before this can be sent.
              </p>
              <ul className="mt-2 list-disc space-y-2 pl-6">
                {errorFields.map((field) => (
                  <li key={field}>
                    <a
                      href={`#${field}`}
                      onClick={(event) => jumpToField(event, field)}
                      className="underline underline-offset-4 hover:no-underline"
                    >
                      {fieldLabels[field]}: {errors[field]}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      <Field id="name" label={fieldLabels.name} error={errors.name}>
        <input
          type="text"
          autoComplete="name"
          autoCapitalize="words"
          required
          className={singleLineClasses}
          maxLength={fieldLimits.name}
          {...fieldProps("name")}
        />
      </Field>

      <Field id="email" label={fieldLabels.email} error={errors.email}>
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          className={singleLineClasses}
          maxLength={fieldLimits.email}
          {...fieldProps("email")}
        />
      </Field>

      <Field id="phone" label={fieldLabels.phone} error={errors.phone}>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          className={singleLineClasses}
          maxLength={fieldLimits.phone}
          {...fieldProps("phone")}
        />
      </Field>

      <Field id="eventType" label={fieldLabels.eventType} error={errors.eventType}>
        {/* Keyed so the chosen option survives React resetting the form after a failed send */}
        <select
          key={values.eventType ?? ""}
          required
          className={`${singleLineClasses} pr-12`}
          {...fieldProps("eventType")}
        >
          <option value="">Choose one</option>
          {eventTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 7l6 6 6-6" />
        </svg>
      </Field>

      <Field id="date" label={fieldLabels.date} error={errors.date}>
        <input
          type="date"
          min={today || undefined}
          max={today ? `${Number(today.slice(0, 4)) + 2}-12-31` : undefined}
          required
          className={singleLineClasses}
          {...fieldProps("date")}
        />
      </Field>

      <Field id="time" label={fieldLabels.time} hint="optional">
        <input
          type="time"
          step={300}
          className={singleLineClasses}
          {...fieldProps("time")}
        />
      </Field>

      <Field id="location" label={fieldLabels.location} error={errors.location}>
        <input
          type="text"
          autoComplete="street-address"
          required
          className={singleLineClasses}
          maxLength={fieldLimits.location}
          {...fieldProps("location")}
        />
      </Field>

      <Field id="guests" label={fieldLabels.guests} hint="optional">
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          className={singleLineClasses}
          maxLength={fieldLimits.guests}
          {...fieldProps("guests")}
        />
      </Field>

      <Field id="notes" label={fieldLabels.notes} hint="optional" className="sm:col-span-2">
        <textarea
          rows={4}
          placeholder="Names and ages, gifts to hand out, pets, how long you'd like him to stay"
          className={textareaClasses}
          maxLength={fieldLimits.notes}
          {...fieldProps("notes")}
        />
      </Field>

      {/* Bot trap. Hidden from people and screen readers; anything typed here drops the request. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="booking-website">Leave this box empty</label>
        <input id="booking-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          aria-disabled={pending}
          className="min-h-14 w-full rounded-md bg-velvet px-8 py-3 text-lg font-semibold text-white hover:bg-velvet-deep focus-visible:bg-velvet-deep aria-disabled:cursor-progress aria-disabled:opacity-70 sm:w-auto"
        >
          {pending ? "Sending request" : "Send request"}
        </button>
        <p className="mt-4 text-base text-ink/75">
          If your date is still open, Santa will hold it for you. Your booking isn&apos;t confirmed until he reaches out to you.
        </p>
      </div>
    </form>
  );
}
