
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Mahakumbh | A Journey Beyond the Ordinary",
  description:
    "Explore the spiritual heritage, sacred events and destinations of Mahakumbh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <body className="font-sans antialiased">
        {children}
          <Toaster position="top-right" richColors closeButton />

      </body>
    </html>
  );
}