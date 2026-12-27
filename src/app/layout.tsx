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
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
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
