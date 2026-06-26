import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prueba imss",
  description: "Prueba Tecnica",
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
