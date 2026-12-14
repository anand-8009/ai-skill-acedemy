import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Skill Academy | Learn AI. Build what’s next.",
  description:
    "Practical AI courses in Varanasi for students, creators, and professionals. Learn the tools, build real projects, and put AI to work.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
