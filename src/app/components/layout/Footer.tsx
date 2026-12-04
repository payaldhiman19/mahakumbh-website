
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Mail, ArrowUpRight } from "lucide-react";

type FooterLink = {
  name: string;
  href: string;
};

type ImageItem = {
  title: string;
  imageUrl: string;
};

const footerLinks: FooterLink[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
];

export default function Footer() {
  const [logo, setLogo] = useState("");

  useEffect(() => {
    const fetchLogo = async () => {
      try {
        const response = await fetch(
          "/api/admin/images?section=gallery"
        );

        const result = await response.json();

        if (!response.ok) {
          console.error("Logo API error:", result.message);
          return;
        }

        const logoImage = (result.data || []).find(
          (image: ImageItem) =>
            image.title?.trim().toLowerCase() === "mahakumbh logo"
        );

        if (logoImage) {
          setLogo(logoImage.imageUrl);
        } else {
          console.error("Logo not found:", result.data);
        }
      } catch (error) {
        console.error("Failed to fetch logo:", error);
      }
    };

    fetchLogo();
  }, []);

  return (
    <footer className="border-t border-[#e5dac9] bg-[#f1eadd] px-6 pt-16 text-[#29251f]">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 border-b border-[#d8cbb8] pb-12 md:grid-cols-3">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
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

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#786f63]">
              Discover the spiritual heritage, sacred traditions
              and timeless experiences of Mahakumbh.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-[#786f63]">
              <MapPin size={17} className="text-[#a94f2d]" />
              Prayagraj, Uttar Pradesh, India
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 font-serif text-xl text-[#a94f2d]">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-[#786f63] transition hover:text-[#a94f2d]"
                  >
                    {link.name}
                    <ArrowUpRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 font-serif text-xl text-[#a94f2d]">
              Get in Touch
            </h3>

            <p className="text-sm leading-7 text-[#786f63]">
              Have questions or need information about your visit
              to Prayagraj?
            </p>

            <a
              href="mailto:info@mahakumbh.com"
              className="mt-5 inline-flex items-center gap-3 text-sm text-[#786f63] transition hover:text-[#a94f2d]"
            >
              <Mail size={17} className="text-[#a94f2d]" />
              Contact Us
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-4 py-6 text-xs text-[#786f63] md:flex-row">
          <p>
            © 2026 Mahakumbh. All rights reserved.
          </p>

          <p>
            Celebrating Faith, Culture & Spirituality
          </p>
        </div>

      </div>
    </footer>
  );
}
