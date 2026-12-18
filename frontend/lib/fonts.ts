import { EB_Garamond, DM_Sans } from "next/font/google";

export const headingFont = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: "normal",
  display: "swap",
  variable: "--font-hotel-heading",
});

export const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: "normal",
  display: "swap",
  variable: "--font-hotel-body",
});