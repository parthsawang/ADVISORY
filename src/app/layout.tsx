import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AURELIA | Audit, Tax, Advisory & Financial Consulting",
  description: "Aurelia Advisory provides bespoke audit, taxation, risk management, and strategic advisory services for growing enterprises, high-net-worth individuals, and corporate clients worldwide. Navigate finance with absolute confidence.",
  keywords: ["Audit", "Tax Advisory", "Risk Consulting", "Financial Advisory", "Corporate Finance", "Wealth Management", "Aurelia Advisory"],
  authors: [{ name: "Aurelia & Co. Advisory" }],
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  themeColor: "#0A0A0B",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aureliaadvisory.com",
    title: "AURELIA | Elite Financial Consulting & Advisory",
    description: "Navigate finance with confidence. Strategic advisory, audit, tax, and compliance for corporate leaders and enterprises.",
    siteName: "Aurelia Advisory",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} dark scroll-smooth`}
    >
      <body className="bg-[#0A0A0B] text-[#F5F5F7] font-sans antialiased overflow-x-hidden selection:bg-[#C5A059]/30 selection:text-[#C5A059]">
        {children}
      </body>
    </html>
  );
}
