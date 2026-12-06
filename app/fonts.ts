import { Hanken_Grotesk, Schibsted_Grotesk } from "next/font/google";

export const heading = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-schibsted",
  display: "swap",
});

export const body = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hanken",
  display: "swap",
});
