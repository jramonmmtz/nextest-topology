import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nextest Networks",
  description: "Educational network topology canvas built with Next.js and React Flow",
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
