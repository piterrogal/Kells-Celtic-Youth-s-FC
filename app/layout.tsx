import type { Metadata } from "next";
import "./globals.css";
import "../styles/theme.css";
import { siteData } from "./site-data";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: `${siteData.name} | Kells, Co. Meath`,
  description:
    "Official club contact details, location and social links for Kells Celtic Youths FC in Kells, Co. Meath.",
  openGraph: {
    title: `${siteData.name} | Kells, Co. Meath`,
    description:
      "Official club contact details, location and social links for Kells Celtic Youths FC in Kells, Co. Meath.",
    images: ["/images/hero.jpg"]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
