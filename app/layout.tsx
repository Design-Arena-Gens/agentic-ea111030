import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FB Ads Competitor Spy",
  description: "Monitor and analyze competitor Facebook advertising strategies",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
