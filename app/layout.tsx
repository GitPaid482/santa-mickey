import type { Metadata } from "next";
import { Alfa_Slab_One, Roboto_Slab } from "next/font/google";
import { GrownUpGate } from "@/components/GrownUpGate";
import { MotionProvider } from "@/components/MotionProvider";
import { grownUpGateScript, SITE_WRAPPER_ID } from "@/lib/grownUpGate";
import { siteUrl } from "@/lib/siteUrl";
import "./globals.css";

const alfaSlab = Alfa_Slab_One({ variable: "--font-alfa", subsets: ["latin"], weight: "400" });
const robotoSlab = Roboto_Slab({ variable: "--font-roboto-slab", subsets: ["latin"] });

const description =
  "Santa Mickey visits homes, parties, schools and events around Greater Louisville and Kentuckiana. See what he does and ask for a date.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Santa Mickey | Book a Santa visit",
    template: "%s | Santa Mickey",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Santa Mickey",
    title: "Santa Mickey | Book a Santa visit",
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Santa Mickey | Book a Santa visit",
    description,
  },
};

// StructuredData (components/StructuredData.tsx) is ready but not mounted yet:
// add it inside <body> once the real phone, email and area are in lib/site.ts.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${alfaSlab.variable} ${robotoSlab.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: grownUpGateScript }} />
      </head>
      <body className="font-sans">
        <MotionProvider>
          <GrownUpGate />
          <div id={SITE_WRAPPER_ID}>{children}</div>
        </MotionProvider>
      </body>
    </html>
  );
}
