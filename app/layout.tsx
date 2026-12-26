import { DM_Sans, Geist, JetBrains_Mono } from "next/font/google";
import { DisclosureBehaviour } from "@/components/DisclosureBehaviour";
import { MotionObserver } from "@/components/motion/MotionObserver";
import { PrintMasthead } from "@/components/PrintMasthead";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ui } from "@/content/en/shared";
import { SITE_ORIGIN, layoutMetadata } from "@/lib/seo";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/layout.css";
import "@/styles/components.css";
import "@/styles/home.css";
import "@/styles/pricing.css";
import "@/styles/procurement.css";
import "@/styles/pages.css";
import "@/styles/project.css";
import "@/styles/artwork.css";
import "@/styles/print.css";
import "@/styles/motion.css";

const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist" });
const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-dm-sans" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  preload: false,
});

export const metadata = layoutMetadata;

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          {ui.skipLink}
        </a>
        <SiteHeader />
        <PrintMasthead origin={SITE_ORIGIN} />
        <main id="main" tabIndex={-1} className="site-main">
          {children}
        </main>
        <SiteFooter />
        <DisclosureBehaviour />
        <MotionObserver />
      </body>
    </html>
  );
}
