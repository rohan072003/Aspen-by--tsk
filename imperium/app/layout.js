import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import AspenNav from "@/components/AspenNav";
// import Footer from "@/components/Footer";
import SiteFooter from "@/components/SiteFooter";
// import MobileGate from "@/components/MobileGate";
import { ASPEN } from "@/lib/aspen";

const dmSans = DM_Sans({
  variable: "--font-aspen-nav",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-aspen-hero",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: `${ASPEN.name} | HRMS & Security Solutions`,
    template: `%s | ${ASPEN.shortName}`,
  },
  description:
    "Aspen Systems & Software — HR and workforce software, CCTV, biometric access, smart locks and gate automation in Pune.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${manrope.variable} h-full scroll-smooth antialiased`}
    >
      <body
        className="min-h-full"
        style={{ fontFamily: "var(--font-aspen-nav), ui-sans-serif, system-ui" }}
      >
        <div className="aspen-root min-h-dvh">
          {/* <MobileGate /> phone blocker removed: site is fully responsive */}
          <div className="aspen-desktop">
            <AspenNav />
            <main>{children}</main>
            {/* <Footer /> superseded by SiteFooter */}
            <SiteFooter />
          </div>
        </div>
      </body>
    </html>
  );
}
