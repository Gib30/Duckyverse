import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Duckyverse",
  description: "A playful interactive art experience where words become duck-themed visual worlds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
