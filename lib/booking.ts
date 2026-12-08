export const bookingFields = [
  "name",
  "email",
  "phone",
  "eventType",
  "date",
  "time",
  "location",
  "guests",
  "notes",
] as const;

export type BookingField = (typeof bookingFields)[number];

// Longest value each field accepts. Used for `maxLength` in the form and
// enforced again in the server action.
export const fieldLimits: Record<BookingField, number> = {
  name: 80,
  email: 254,
  phone: 30,
  eventType: 60,
  date: 10,
  time: 5,
  location: 200,
  guests: 40,
  notes: 1500,
};

export interface BookingState {
  status: "idle" | "error" | "sent";
  errors: Partial<Record<BookingField, string>>;
  values: Partial<Record<BookingField, string>>;
}

export const initialBookingState: BookingState = {
  status: "idle",
  errors: {},
  values: {},
};
