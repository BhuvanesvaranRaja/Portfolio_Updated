import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhuvanesvaran R — Full-Stack Developer",
  description:
    "Full-Stack Developer with 3+ years at Sumanas Technologies building React.js/Next.js/Vue.js front ends, Node.js/Express & Laravel APIs, MongoDB/MySQL data models, and scoped LLM/MCP integrations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-canvas text-ink font-sans antialiased selection:bg-accent/30 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
