import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "decibel — Music Intelligence Studio",
  description: "Understand your sound.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
