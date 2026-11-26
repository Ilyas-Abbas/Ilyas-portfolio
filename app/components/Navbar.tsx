"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { scrollToSection } from "../utils/scrollToSection";

const navLinks = [
  { name: "Work", href: "#experience" },
  { name: "Toolbox", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const id = href.replace("#", "");
    if (pathname === "/") scrollToSection(id);
    else router.push(`/#${id}`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-sm transition-[border-color] ${
        scrolled || isOpen ? "border-b border-ink/15" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.svg"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
          <span className="text-[15px] font-semibold tracking-tight">Ilyas Abbas</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://github.com/Ilyas-Abbas"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-ink underline decoration-signal decoration-2 underline-offset-4 hover:text-signal"
          >
            github
          </a>
        </nav>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="font-mono text-xs uppercase md:hidden"
          aria-expanded={isOpen}
          aria-label="Toggle menu"
        >
          {isOpen ? "close" : "menu"}
        </button>
      </div>

      {isOpen && (
        <nav className="flex flex-col px-5 pb-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="border-b border-ink/10 py-3 text-2xl font-medium tracking-tight"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://github.com/Ilyas-Abbas"
            target="_blank"
            rel="noopener noreferrer"
            className="pt-4 font-mono text-sm text-signal"
          >
            github.com/Ilyas-Abbas
          </a>
        </nav>
      )}
    </header>
  );
}
