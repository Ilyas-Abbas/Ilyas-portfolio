"use client";
import Link from "next/link";
import Image from "next/image";
import React from "react";
import { motion, useAnimation } from "framer-motion";

export default function Navbar() {
  return (
    <div className="navbar bg-neutral relative">
      <div className="flex-1">
        <Link href="/">
          <Image
            src="/logo_ilyas.png"
            alt="ILYAS Logo"
            width={100}
            height={24}
            priority
          />
        </Link>
      </div>
      <div className="dropdown dropdown-end lg:hidden">
        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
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
        <ul
          tabIndex={0}
          className="menu dropdown-content bg-neutral rounded-box z-[1] mt-2 w-52 p-2 shadow"
        >
          <li>
            <Link href="/">SERVICES</Link>
          </li>
          <li>
            <Link href="/">WORKS</Link>
          </li>
          <li>
            <Link href="/">ABOUT</Link>
          </li>
          <li>
            <Link href="/Contact">CONTACT</Link>
          </li>
        </ul>
      </div>
      <div className="hidden lg:flex flex-none">
        <ul className="menu menu-horizontal px-1">
          <motion.li
            whileHover={{
              transition: { duration: 1 },
            }}
          >
            <Link href="/">SERVICES</Link>
          </motion.li>
          <motion.li>
            <Link href="/">WORKS</Link>
          </motion.li>
          <motion.li>
            <Link href="/">ABOUT</Link>
          </motion.li>
          <motion.li>
            <Link href="/Contact">CONTACT</Link>
          </motion.li>
        </ul>
      </div>
    </div>
  );
}
