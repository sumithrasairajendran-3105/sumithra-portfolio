import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sumithra Rajendran | Full Stack Developer (React.js & React Native)",
  description:
    "Interactive developer portfolio of Sumithra Rajendran — Full Stack Developer with 3 years of experience building React.js web portals and React Native Android & iOS applications.",
  keywords: [
    "Sumithra Rajendran",
    "Full Stack Developer",
    "React.js",
    "React Native",
    "TypeScript",
    "Expo",
    "Next.js",
    "Tailwind CSS",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
      { url: "/icon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/icon-192x192.png?v=2", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#0B1020] text-[#E8EAF4]">{children}</body>
    </html>
  );
}
