"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import { scrollToSection } from "../utils/scrollToSection";

export default function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const closeDropdown = () => {
    setIsDropdownOpen(false);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    closeDropdown();
    if (pathname === "/") {
      scrollToSection(id);
    } else {
      router.push(`/#${id}`);
    }
  };

  return (
    <div className="navbar bg-neutral relative">
      <div className="flex-1">
        <Link href="/">
          <Image
            src="/logo_ilyas.webp"
            alt="ILYAS Logo"
            width={100}
            height={24}
            priority
          />
        </Link>
      </div>
      <div className="dropdown dropdown-end lg:hidden">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-ghost btn-circle"
          onClick={toggleDropdown}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </div>
        {isDropdownOpen && (
          <ul className="menu dropdown-content bg-neutral rounded-box z-[1] mt-2 w-52 p-2 shadow">
            <li>
              <a
                href="#services"
                onClick={(e) => handleNavClick(e, "services")}
              >
                SERVICES
              </a>
            </li>
            <li>
              <a href="#works" onClick={(e) => handleNavClick(e, "works")}>
                WORKS
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleNavClick(e, "about")}>
                ABOUT
              </a>
            </li>
            <li onClick={closeDropdown}>
              <Link href="/Contact">CONTACT</Link>
            </li>
          </ul>
        )}
      </div>
      <div className="hidden lg:flex flex-none">
        <ul className="menu menu-horizontal px-1">
          <motion.li whileHover={{ transition: { duration: 1 } }}>
            <a href="#services" onClick={(e) => handleNavClick(e, "services")}>
              SERVICES
            </a>
          </motion.li>
          <motion.li>
            <a href="#works" onClick={(e) => handleNavClick(e, "works")}>
              WORKS
            </a>
          </motion.li>
          <motion.li>
            <a href="#about" onClick={(e) => handleNavClick(e, "about")}>
              ABOUT
            </a>
          </motion.li>
          <motion.li>
            <Link href="/Contact">CONTACT</Link>
          </motion.li>
        </ul>
      </div>
    </div>
  );
}
