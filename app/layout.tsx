import { DM_Sans, Geist, JetBrains_Mono } from "next/font/google";
import { DisclosureBehaviour } from "@/components/DisclosureBehaviour";
import { MotionObserver } from "@/components/motion/MotionObserver";
import { layoutMetadata } from "@/lib/seo";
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

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  preload: false,
});

export const metadata = layoutMetadata;

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // scripts/languages.mjs sets lang on the translated pages after the build.
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        {children}
        <DisclosureBehaviour />
        <MotionObserver />
      </body>
    </html>
  );
}
