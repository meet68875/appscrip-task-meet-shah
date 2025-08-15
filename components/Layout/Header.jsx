"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 w-full">
      {/* Top Row */}
      <div className="max-w-[1280px] mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-3 min-w-[80px]">
          {/* Hamburger Menu Icon (mobile only) */}
          <button
            className="md:hidden text-xl"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open Menu"
          >
            <i className="pi pi-bars" />
          </button>

          {/* Small Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/images/Logo.svg"
              alt="Small Logo"
              width={30}
              height={30}
              priority
            />
          </div>
        </div>


        <div className="text-lg sm:text-md md:text-2xl font-bold tracking-wide text-center flex-1">
          LOGO
        </div>

        <div className="flex items-center gap-4 justify-end min-w-[80px]">
          <button aria-label="Search">
            <Image
              src="/images/search-normal.svg"
              alt="Search"
              width={18}
              height={18}
            />
          </button>
          <button aria-label="Wishlist">
            <Image
              src="/images/heart.svg"
              alt="Wishlist"
              width={18}
              height={18}
            />
          </button>
          <button aria-label="Cart">
            <Image
              src="/images/shopping-bag.svg"
              alt="Cart"
              width={18}
              height={18}
            />
          </button>
        <div className="hidden sm:flex items-center gap-1 cursor-pointer text-sm">
  <span>ENG</span>
  <i className="pi pi-chevron-down text-xs" />
</div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 py-2 hidden md:block">
        <nav className="flex justify-center gap-10 text-sm font-medium">
          <Link href="/shop" className="hover:text-black text-gray-700">
            Shop
          </Link>
          <Link href="/skills" className="hover:text-black text-gray-700">
            Skills
          </Link>
          <Link href="/stories" className="hover:text-black text-gray-700">
            Stories
          </Link>
          <Link href="/about" className="hover:text-black text-gray-700">
            About
          </Link>
          <Link href="/contact" className="hover:text-black text-gray-700">
            Contact Us
          </Link>
        </nav>
      </div>

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 border-b flex justify-between items-center">
          <span className="font-bold text-lg">Menu</span>
          <button
            className="text-xl"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close Menu"
          >
            <i className="pi pi-times" />
          </button>
        </div>
        <nav className="flex flex-col gap-4 p-4 text-sm font-medium">
          <Link href="/shop" onClick={() => setSidebarOpen(false)}>
            Shop
          </Link>
          <Link href="/skills" onClick={() => setSidebarOpen(false)}>
            Skills
          </Link>
          <Link href="/stories" onClick={() => setSidebarOpen(false)}>
            Stories
          </Link>
          <Link href="/about" onClick={() => setSidebarOpen(false)}>
            About
          </Link>
          <Link href="/contact" onClick={() => setSidebarOpen(false)}>
            Contact Us
          </Link>
        </nav>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-30 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </header>
  );
}
