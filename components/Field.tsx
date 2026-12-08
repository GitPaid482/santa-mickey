import type { ReactNode } from "react";

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

// Shared look for every control. The border turns dark on focus so the focus
// state doesn't rely on the brass outline alone.
export const inputClasses =
  "block w-full rounded-lg border-2 border-ink/40 bg-white px-4 text-lg text-ink placeholder:text-ink/60 focus-visible:border-ink aria-[invalid=true]:border-velvet aria-[invalid=true]:focus-visible:border-velvet-deep";

// Text, date, time and select controls all share one fixed height (56px) so
// they line up in Chrome and Safari, which size date and time inputs differently.
export const singleLineClasses = `${inputClasses} h-14 appearance-none [&::-webkit-date-and-time-value]:text-left`;

export const textareaClasses = `${inputClasses} min-h-36 py-3 leading-relaxed`;

export function Field({ id, label, hint, error, className = "", children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-lg font-semibold">
        {label}
        {hint && <span className="ml-2 text-base font-normal text-ink/75">{hint}</span>}
      </label>
      <div className="relative mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-base font-medium text-velvet">
          {error}
        </p>
      )}
    </div>
  );
}
