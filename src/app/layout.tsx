
// import type { Metadata } from "next";
// import { Inter, Playfair_Display, Geist } from "next/font/google";
// import "./globals.css";
// import Navbar from "./components/layout/Navbar";
// import Footer from "./components/layout/Footer";
// import { cn } from "@/lib/utils";
// import { headers } from "next/headers";

// const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
// });

// const playfair = Playfair_Display({
//   subsets: ["latin"],
//   variable: "--font-playfair",
// });

// export const metadata: Metadata = {
//   title: "Mahakumbh | A Journey Beyond the Ordinary",
//   description:
//     "Explore the spiritual heritage, sacred events and destinations of Mahakumbh.",
// };

// export default async function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   const headersList = await headers();
//   const pathname = headersList.get("x-next-url") || "";
//   const isAdmin = pathname.startsWith("/admin");

//   return (
//     <html lang="en" className={cn("font-sans", geist.variable)}>
//       <body className={`${inter.variable} ${playfair.variable}`}>
//         {!isAdmin && <Navbar />}
//         {children}
//         {!isAdmin && <Footer />}
//       </body>
//     </html>
//   );
// }


import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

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
      </body>
    </html>
  );
}