interface PhotoPlaceholderProps {
  label: string;
  className?: string;
  tone?: "light" | "dark";
}

const tones = {
  light: {
    box: "border-pine/45 bg-pine/[0.06] text-pine",
    badge: "bg-pine text-snow",
  },
  dark: {
    box: "border-white/50 bg-white/10 text-white",
    badge: "bg-white/20 text-white",
  },
};

export function PhotoPlaceholder({ label, className = "", tone = "light" }: PhotoPlaceholderProps) {
  const toneClasses = tones[tone];

  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={`@container flex flex-col items-center justify-center overflow-hidden border-2 border-dashed text-center ${toneClasses.box} ${className}`}
    >
      {/* Sizes step up with the width of the box itself, so small tiles stay tidy */}
      <div className="flex flex-col items-center gap-2 p-3 @[13rem]:gap-3 @[13rem]:p-6">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full @[13rem]:h-12 @[13rem]:w-12 ${toneClasses.badge}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5 @[13rem]:h-6 @[13rem]:w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.4-2.2h5.2L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z" />
            <circle cx="12" cy="13" r="3.25" />
          </svg>
        </span>
        <p className="max-w-[17rem] text-sm leading-snug @[13rem]:text-base @[13rem]:leading-snug">
          <span className="block font-semibold">Photo goes here</span>
          <span className="mt-0.5 block text-sm leading-snug opacity-85">{label}</span>
        </p>
      </div>
    </div>
  );
}
