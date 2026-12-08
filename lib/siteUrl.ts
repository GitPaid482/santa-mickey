// The real domain is not known yet. Set NEXT_PUBLIC_SITE_URL (no trailing slash needed)
// in the host's settings once there is one.
const fallbackUrl = "http://localhost:3000";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl).replace(/\/+$/, "");
