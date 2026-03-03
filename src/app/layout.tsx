import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SPM Countdown & Study Planner",
  description: "Your ultimate SPM preparation companion - Track time, organize schedules, and stay motivated!",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ms">
      <head>
        <meta name="theme-color" content="#0a0a0f" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
