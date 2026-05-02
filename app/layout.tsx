import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zihao Qi | AI/ML Systems & Software Engineering",
  description:
    "Portfolio for Zihao Qi, a Computer Science PhD student building AI-enabled products, distributed systems, and formal reasoning tools.",
};

function ThemeScript() {
  const script = `
    (() => {
      try {
        const saved = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        if (saved === "dark" || (!saved && prefersDark)) {
          document.documentElement.classList.add("dark");
        }
      } catch (error) {}
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
