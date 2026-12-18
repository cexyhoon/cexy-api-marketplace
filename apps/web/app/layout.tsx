import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tessa API Marketplace",
  description:
    "Discover, publish and manage APIs with Tessa."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
