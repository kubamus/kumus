import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kuba Musielski | Fullstack Web Developer",
  description:
    "Portfolio website for Kuba Musielski, a fullstack web developer building fast, precise, production-ready web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="flex min-h-full flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}
