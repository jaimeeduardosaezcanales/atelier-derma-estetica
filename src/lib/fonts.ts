import { Cormorant_Garamond, Geist } from "next/font/google";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

export const fontVariables = `${geist.variable} ${cormorant.variable}`;
