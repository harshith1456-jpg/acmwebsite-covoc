import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";

import { SmoothScroll } from "@/components/motion/smooth-scroll";

import "./globals.css";

// One family for everything: Plus Jakarta Sans, a geometric sans with open,
// friendly shapes. It's a variable font, so every weight comes in one file.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ACM VNRVJIET",
  description:
    "The ACM student chapter at VNRVJIET, Hyderabad: hackathons, coding contests, workshops and a community of 1,350+ students.",
};

/**
 * A reload starts on the first screen, not wherever the page was left or at a
 * #section from an earlier nav click. Runs before the page paints, so there's
 * no jump. Back and forward still restore where you were.
 */
/**
 * Things that animate in as the page opens start hidden, so they don't show
 * for a moment first. EnterAnimations takes over; if it never runs, they show
 * after three seconds anyway.
 */
const ENTER_PENDING = `(function(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var r=document.documentElement;r.classList.add("enter-pending");setTimeout(function(){r.classList.remove("enter-pending")},3000);}catch(e){}})();`;

const RELOAD_TO_TOP = `(function(){try{var n=performance.getEntriesByType("navigation")[0];if(!n||n.type!=="reload")return;history.scrollRestoration="manual";if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);window.scrollTo(0,0);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // The enter-pending class is added before React loads (see ENTER_PENDING).
      suppressHydrationWarning
      className={`${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-page font-body text-ink">
        <Script id="reload-to-top" strategy="beforeInteractive">
          {RELOAD_TO_TOP}
        </Script>
        <Script id="enter-pending" strategy="beforeInteractive">
          {ENTER_PENDING}
        </Script>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
