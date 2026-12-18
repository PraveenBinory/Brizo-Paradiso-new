import type { Metadata } from "next";
import "./globals.css";

import { headingFont, bodyFont } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Brizo Paradiso Hotel | Polhena Beach, Sri Lanka",
  description:
    "Discover Brizo Paradiso Hotel, a charming boutique hotel near Madiha and Polhena Beach in Matara, Sri Lanka. Enjoy comfortable accommodation and authentic Sri Lankan hospitality.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable}`}
    >
      <body
        className={`${bodyFont.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}