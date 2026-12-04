
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type ImageItem = {
  title: string;
  imageUrl: string;
};

// Navbar animation
const navbarVariants: Variants = {
  hidden: { y: -80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Logo animation
const logoVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5 },
  },
};

// Navigation container animation
const navContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

// Individual navigation link animation
const navItemVariants: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

type NavLink = {
  name: string;
  href: string;
};

const navLinks: NavLink[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [logo, setLogo] = useState("");

  useEffect(() => {
    const fetchLogo = async () => {
      try {
        const response = await fetch(
          "/api/admin/images?section=gallery"
        );

        const result = await response.json();

        if (!response.ok) {
          console.error("Failed to fetch logo:", result.message);
          return;
        }

        const logoImage = (result.data || []).find(
          (image: ImageItem) =>
            image.title?.trim().toLowerCase() === "mahakumbh logo"
        );

        if (logoImage) {
          setLogo(logoImage.imageUrl);
        } else {
          console.error("Mahakumbh logo not found in gallery");
        }
      } catch (error) {
        console.error("Failed to fetch logo:", error);
      }
    };

    fetchLogo();
  }, []);

  return (
    <motion.header
      variants={navbarVariants}
      initial="hidden"
      animate="visible"
      className="sticky top-0 z-50 border-b border-[#e9dfcf] bg-[#faf7f0]/95 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <motion.div variants={logoVariants}>
          <Link href="/" className="flex flex-col">
            {logo && (
              <img
                src={logo}
                alt="Mahakumbh Logo"
                width={170}
                height={80}
                className="h-auto w-[170px] object-contain"
              />
            )}
          </Link>
        </motion.div>

        {/* Desktop links */}
        <motion.div
          variants={navContainerVariants}
          initial="hidden"
          animate="visible"
          className="hidden items-center gap-8 lg:flex"
        >
          {navLinks.map((link) => (
            <motion.div key={link.name} variants={navItemVariants}>
              <Link
                href={link.href}
                className="relative text-sm font-medium text-[#51483e]
                  after:absolute after:-bottom-2 after:left-0
                  after:h-[2px] after:w-0 after:bg-[#bd5731]
                  after:transition-all after:duration-300
                  hover:after:w-full"
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Desktop CTA */}
        <Button
          render={<Link href="/book" />}
          className="hidden rounded-full border border-[#d9b99a] bg-[#f6e8d8] px-6 text-[#b5532f]
            hover:border-[#b5532f] hover:bg-[#b5532f] hover:text-[#faf7f0] lg:inline-flex"
        >
          Start Booking
        </Button>

        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="Open menu"
                className="h-11 w-11 rounded-full border-[#e9dfcf] bg-white/60 text-[#b5532f] lg:hidden"
              >
                <Menu size={22} />
              </Button>
            }
          />

          <SheetContent side="right" className="bg-[#faf7f0] px-6">
            <SheetHeader>
              <SheetTitle className="text-[#51483e]">
                Menu
              </SheetTitle>
            </SheetHeader>

            <div className="mt-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <SheetClose key={link.name}>
                  <Link
                    href={link.href}
                    className="rounded-lg px-3 py-3 text-base font-medium text-[#51483e]
                      transition-colors hover:bg-[#f3e9d8] hover:text-[#b5532f]"
                  >
                    {link.name}
                  </Link>
                </SheetClose>
              ))}

              <SheetClose
                render={
                  <Button
                    render={<Link href="/plan-your-visit" />}
                    className="mt-3 rounded-full bg-[#b5532f] text-[#faf7f0] hover:bg-[#9a4527]"
                  >
                    Plan Your Visit
                  </Button>
                }
              />
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </motion.header>
  );
}
