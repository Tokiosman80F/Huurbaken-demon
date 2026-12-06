import type { Metadata } from "next";
import { body, heading } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Huurbaken",
};

// ponytail: lang is fixed until next-intl's [locale] layout takes over.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
