import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blogpost Writing Journal",
  description: "A small writing journal stored in this browser."
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
