import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js JWT Authentication",
  description: "Simple and complete JWT authentication system in Next.js",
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
